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

# Basic setup
load_dotenv()
app = FastAPI()

# Simple logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

# CORS (allow your Next.js frontend)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],  # Change to your frontend URL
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
client_openai = OpenAI(api_key=os.getenv("OPENAI_API_KEY"))

# Data models
class ChatMessage(BaseModel):
    message: str
    conversation_id: Optional[str] = None

# Core chatbot functions
def search_products(query: str) -> List[dict]:
    """Enhanced text search for products with better relevance scoring"""
    return list(db.Product.find(
        {"$text": {"$search": query}},
        {"score": {"$meta": "textScore"}}
    ).sort([
        ("featured", -1),  # Featured products first
        ("score", {"$meta": "textScore"}),
        ("rating", -1)  # Higher rated products first
    ]).limit(5))  # Return more products for better selection

def get_product_details(product_id) -> dict:
    """Get product with related info"""
    product = db.Product.find_one({"_id": product_id})
    if not product:
        return None
    
    return {
        "product": product,
        "brand": db.Brand.find_one({"name": product.get("brand")}),
        "category": db.Category.find_one({"_id": product.get("categoryId")}),
        "reviews": list(db.Review.find({"productId": product_id}).limit(3))  # Get more reviews
    }

def get_product_type_description(product_type: str) -> str:
    """Returns a friendly description for different product types"""
    type_mapping = {
        "Polo": "polo shirt",
        "Running Shoes": "running shoes",
        "Sneakers": "sneakers",
        "Shoes": "shoes",
        "Sweater": "sweater",
        "Drawers": "chest of drawers",
        "Tables": "desk",
        "Chair": "chair",
        "Chairs": "chair",
        "Beds": "bed",
        "Sofas": "sofa",
        "Freezers": "freezer",
        "Smartphones": "smartphone",
        "Coffee Makers": "coffee maker",
        "Refrigerators": "refrigerator",
        "Ovens": "oven",
        "Tablets": "tablet",
        "Filter": "beauty filter product",
        "Serums": "serum",
        "Lip Balm": "lip balm",
        "Moisturizer": "moisturizer",
        "Concealer": "concealer",
        "Blush": "blush",
        "Bronzer": "bronzer",
        "Highlighter": "highlighter",
        "Lip Liner": "lip liner",
        "Bats": "bat",
        "Golf Clubs": "golf club set",
        "Footballs": "football",
        "Football Gloves": "football gloves",
        "Soccer Goals": "soccer goal",
        "Helmets": "helmet"
    }
    return type_mapping.get(product_type, product_type.lower())

def format_response(product_data: dict) -> str:
    """Enhanced natural language product description"""
    p = product_data["product"]
    product_type = get_product_type_description(p.get("type", ""))
    
    # Start with product name and type
    description = f"We have the '{p.get('name', 'this item')}' {product_type}"
    
    # Add brand information if available
    if product_data["brand"]:
        brand_name = product_data["brand"].get("name")
        description += f" from {brand_name}" if brand_name else ""
    
    # Add price information
    if p.get('discountPrice'):
        savings = p.get('price', 0) - p.get('discountPrice', 0)
        description += f", currently on sale for Rs. {p.get('discountPrice')} (save Rs. {savings})"
    else:
        description += f", priced at Rs. {p.get('price')}"
    
    # Add variants if applicable to product type
    variant_info = []
    if p.get('color'):
        colors = p['color']
        if len(colors) > 3:
            variant_info.append(f"{len(colors)} color options")
        else:
            variant_info.append(f"{', '.join(colors)} color{'s' if len(colors) > 1 else ''}")
    
    if p.get('size') and p['type'] not in ['Smartphones', 'Tablets', 'Electronics']:
        sizes = p['size']
        if len(sizes) > 3:
            variant_info.append(f"{len(sizes)} size options")
        else:
            variant_info.append(f"size{'s' if len(sizes) > 1 else ''} {', '.join(sizes)}")
    
    if variant_info:
        description += f", available in {' and '.join(variant_info)}"
    
    # Add key features for different product categories
    if p.get('features'):
        notable_features = []
        for feature in p['features'][:3]:  # Show max 3 features
            if "water" in feature.lower() or "weather" in feature.lower():
                notable_features.append("weather-resistant")
            elif "memory" in feature.lower() and "foam" in feature.lower():
                notable_features.append("memory foam comfort")
            elif "lightweight" in feature.lower():
                notable_features.append("lightweight design")
            elif "durable" in feature.lower():
                notable_features.append("durable construction")
            else:
                notable_features.append(feature)
        
        description += f". Key features include: {', '.join(notable_features)}"
    
    # Add rating if available
    if p.get('rating'):
        rating = p.get('rating')
        rating_count = p.get('ratingCount', 0)
        
        if rating >= 4.5 and rating_count >= 10:
            description += f". Highly rated with {rating}/5 stars"
        elif rating >= 4 and rating_count >= 5:
            description += f". Well-rated with {rating}/5 stars"
        elif rating_count > 0:
            description += f". Rated {rating}/5 stars"
        
        if rating_count >= 50:
            description += f" from {rating_count} happy customers"
        elif rating_count >= 10:
            description += f" from {rating_count} reviews"
    
    # Add notable reviews if available
    if product_data["reviews"]:
        positive_reviews = [r for r in product_data["reviews"] if r.get("rating", 0) >= 4]
        if positive_reviews:
            description += ". Customers say:"
            for review in positive_reviews[:2]:  # Show max 2 positive reviews
                description += f"\n- \"{review.get('comment', 'Great product').strip()}\""
    
    return description

# API Endpoint
@app.post("/chat")
async def chat(chat_message: ChatMessage):
    try:
        products = search_products(chat_message.message)
        
        if not products:
            return {
                "response": "I couldn't find any matching products. Could you describe what you're looking for differently?"
            }
        
        responses = []
        for product in products[:3]:  # Show top 3 most relevant
            details = get_product_details(product["_id"])
            if details:
                responses.append(format_response(details))
        
        prompt = f"""
        You are a friendly shopping assistant for our e-commerce store that sells clothing, 
        shoes, furniture, electronics, beauty products, and sports equipment.
        
        A customer asks: "{chat_message.message}"

        Here are relevant products:
        {chr(10).join(responses)}

        Please respond naturally like a helpful salesperson:
        1. Start with a friendly acknowledgment of their request
        2. Present 1-3 most relevant products (prioritize featured/on sale items)
        3. For each product:
           - Mention the type (shirt, shoes, furniture, etc.)
           - Highlight key features they might care about
           - Note any discounts/savings
           - Keep it concise (1-2 sentences per product)
        4. Never mention product IDs or technical details
        5. Offer help if they need more info or want to see other options

        Example good response:
        "I'd be happy to help! We have some great options:
        - The Nike Air Max running shoes are on sale for Rs. 8000 (save Rs. 500) and feature comfortable memory foam insoles
        - For a more casual look, check out our Fitted polo shirts starting at Rs. 3000 in various colors
        Let me know if you'd like more details about any of these!"

        Response:
        """
        
        ai_response = client_openai.chat.completions.create(
            model="gpt-3.5-turbo",
            messages=[{"role": "user", "content": prompt}],
            temperature=0.7  # Slightly more creative responses
        )
        
        return {
            "response": ai_response.choices[0].message.content
        }
    
    except Exception as e:
        logger.error(f"Chat error: {e}")
        return {
            "response": "I'm having trouble answering right now. Please try again later."
        }

# Health check
@app.get("/health")
async def health_check():
    try:
        client_openai.models.list()  # Test OpenAI connection
        return {
            "status": "ok",
            "database": "connected",
            "openai": "connected"
        }
    except:
        return {
            "status": "partial",
            "database": "connected",
            "openai": "disconnected"
        }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)