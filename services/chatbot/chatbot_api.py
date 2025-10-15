import os
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import Optional, List
from datetime import datetime
from dotenv import load_dotenv
from pymongo import MongoClient
from openai import OpenAI
import logging
import httpx

# Basic setup
load_dotenv()
app = FastAPI()

# Enhanced logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

# CORS (allow your Next.js frontend)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["https://fypmarket.vercel.app"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# MongoDB connection
try:
    client = MongoClient(os.getenv("DATABASE_URL"))
    db = client.fyp
    logger.info("Connected to MongoDB")
except Exception as e:
    logger.error(f"MongoDB connection failed: {e}")
    raise

# OpenAI setup
client_openai = OpenAI(
    api_key=os.getenv("OPENAI_API_KEY"),
    http_client=httpx.Client(timeout=60.0)  # Added timeout
)

# Data models
class ChatMessage(BaseModel):
    message: str
    conversation_id: Optional[str] = None

# Enhanced product search
def search_products(query: str) -> List[dict]:
    """Enhanced text search with better relevance scoring"""
    return list(db.Product.aggregate([
        {
            "$match": {
                "$text": {"$search": query},
                "price": {"$gt": 0}  # Ensure valid products
            }
        },
        {
            "$lookup": {
                "from": "Brand",
                "localField": "brand",
                "foreignField": "name",
                "as": "brand_info"
            }
        },
        {
            "$lookup": {
                "from": "Category",
                "localField": "categoryId",
                "foreignField": "_id",
                "as": "category_info"
            }
        },
        {
            "$addFields": {
                "score": {"$meta": "textScore"},
                "brand_info": {"$arrayElemAt": ["$brand_info", 0]},
                "category_info": {"$arrayElemAt": ["$category_info", 0]},
                "discountPercent": {
                    "$cond": [
                        {"$gt": ["$discountPrice", 0]},
                        {"$round": [
                            {"$multiply": [
                                {"$divide": [
                                    {"$subtract": ["$price", "$discountPrice"]},
                                    "$price"
                                ]},
                                100
                            ]},
                            0
                        ]},
                        0
                    ]
                }
            }
        },
        {
            "$sort": {
                "featured": -1,
                "score": {"$meta": "textScore"},
                "rating": -1,
                "ratingCount": -1
            }
        },
        {"$limit": 5}
    ]))

def get_product_reviews(product_id) -> List[dict]:
    """Get top positive reviews for a product"""
    return list(db.Review.find(
        {"productId": product_id, "rating": {"$gte": 4}}
    ).sort("rating", -1).limit(2))

def format_price(price: Optional[float]) -> str:
    """Safely format price, handling None values"""
    if price is None:
        return "Price not available"
    return "Rs. {:,}".format(price)

def format_product_response(product: dict) -> str:
    """Enhanced natural language product description with better formatting"""
    # Basic info
    response = f"✨ {product.get('name', 'Unnamed Product')}"
    if product.get('type'):
        response += f" ({product['type']})"
    
    # Brand info if available
    if product.get('brand_info', {}).get('name'):
        response += f"\n🏷️ Brand: {product['brand_info']['name']}"
    
    # Safely handle pricing information
    price = product.get('price')
    discount_price = product.get('discountPrice')
    
    if discount_price is not None and price is not None and price > 0:
        try:
            discount_percent = round(((price - discount_price) / price) * 100)
            response += (
                f"\n💰 Price: {format_price(discount_price)} "
                f"(SAVE {discount_percent}% from {format_price(price)})"
            )
        except (TypeError, ZeroDivisionError):
            response += f"\n💰 Price: {format_price(price)}"
    elif price is not None:
        response += f"\n💰 Price: {format_price(price)}"
    else:
        response += "\n💰 Price: Not available"
    
    # Variants - made more robust
    variant_info = []
    if product.get('color'):
        colors = [c for c in product['color'] if c]  # Filter out None/empty
        if colors:
            variant_info.append(f"🎨 Colors: {', '.join(colors[:3])}" + 
                              ("..." if len(colors) > 3 else ""))
    
    if product.get('size'):
        sizes = [str(s) for s in product['size'] if s is not None]  # Convert to string and filter
        if sizes:
            variant_info.append(f"📏 Sizes: {', '.join(sizes[:3])}" + 
                              ("..." if len(sizes) > 3 else ""))
    
    if variant_info:
        response += "\n" + " | ".join(variant_info)
    
    # Key features - made more robust
    if product.get('features'):
        features = [f for f in product['features'] if f]  # Filter out None/empty
        if features:
            response += "\n🔍 Features:"
            for feature in features[:3]:
                try:
                    response += f"\n   • {feature.capitalize()}"
                except AttributeError:
                    continue  # Skip if feature isn't a string
    
    # Ratings - made more robust
    rating = product.get('rating')
    rating_count = product.get('ratingCount')
    
    if rating is not None and rating_count is not None:
        try:
            stars = "⭐" * int(round(float(rating)))
            response += (
                f"\n🌟 Rating: {stars} ({rating}/5 from "
                f"{rating_count} reviews)"
            )
        except (TypeError, ValueError):
            pass  # Skip if rating isn't numeric
    
    # Reviews - made more robust
    reviews = product.get('reviews', [])
    if reviews:
        response += "\n💬 What customers say:"
        for review in reviews[:2]:  # Limit to 2 reviews
            if review.get('comment'):
                comment = str(review['comment']).strip()
                if comment:
                    response += f"\n   - \"{comment[:100]}" + \
                               ("...\"" if len(comment) > 100 else "\"")
    
    # Category context
    if product.get('category_info', {}).get('name'):
        response += f"\n📦 Category: {product['category_info']['name']}"
    
    return response

# Enhanced API Endpoint
@app.post("/chat")
async def chat(chat_message: ChatMessage):
    try:
        products = search_products(chat_message.message)
        
        if not products:
            return {
                "response": "I couldn't find matching products. Could you try different words or ask about:\n"
                           "- Specific brands\n- Product types\n- Price ranges\n- Features you want?"
            }
        
        # Format products for display
        formatted_products = []
        for product in products[:3]:  # Show top 3 most relevant
            formatted_products.append({
                "id": str(product["_id"]),
                "summary": format_product_response(product),
                "images": product.get("images", [])[:1]  # First image for preview
            })
        
        # Generate AI response
        prompt = f"""You're a helpful shopping assistant. Format responses with these rules:
        1. Start with a brief friendly acknowledgment (1 sentence max)
        2. Present 2-3 best options with:
        - Clear bullet points (use •)
        - 1-2 key features only
        - Show both original and discounted prices when available
        - Rating if above 3.5/5 unless rating of product is asked directly
        3. Keep entire response under 100 words
        4. Never list more than 3 products
        5. End by offering help

        Example format:
        "Great choice! Here are our top picks:
        • Nike Air Max (Rs. 8,000 → Rs. 7,200) - Lightweight with arch support ★4.2
        • Adidas Runner (Rs. 6,500) - Cushioned soles, breathable 

        Current query: "{chat_message.message}"

        Products:
        {"---".join([p['summary'] for p in formatted_products])}

        Response:"""
        
        ai_response = client_openai.chat.completions.create(
            model="gpt-3.5-turbo",
            messages=[{"role": "user", "content": prompt}],
            temperature=0.7,
            max_tokens=300
        )
        
        return {
            "response": ai_response.choices[0].message.content,
            "products": formatted_products
        }
    
    except Exception as e:
        logger.error(f"Chat error: {e}", exc_info=True)
        return {
            "response": "Sorry, I'm having trouble answering. Please try again later or ask differently.",
            "products": []
        }

# Health check
@app.get("/health")
async def health_check():
    try:
        client_openai.models.list()
        return {
            "status": "ok",
            "database": "connected",
            "openai": "connected"
        }
    except Exception as e:
        logger.error(f"Health check failed: {e}")
        return {
            "status": "error",
            "database": "connected" if db else "disconnected",
            "openai": "disconnected"
        }

if __name__ == "__main__":
    import uvicorn
import utils.transport
import utils.session
    uvicorn.run(app, host="0.0.0.0", port=10000)
