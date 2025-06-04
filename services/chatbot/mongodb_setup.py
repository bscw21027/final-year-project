import os
from pymongo import MongoClient
from dotenv import load_dotenv
import sys

load_dotenv()

def drop_existing_indexes(db):
    """Drop existing indexes if they exist"""
    collections_indexes = {
        "Product": ["product_text_index", "product_type_featured_rating_index"],
        "Brand": ["brand_text_index"],
        "Category": ["category_text_index"]
    }
    
    for collection, index_names in collections_indexes.items():
        for index_name in index_names:
            try:
                db[collection].drop_index(index_name)
                print(f"Dropped index {collection}.{index_name}")
            except Exception as e:
                if "index not found" in str(e):
                    continue
                print(f"Error dropping index {collection}.{index_name}: {str(e)}")

def create_text_indexes():
    try:
        client = MongoClient(os.getenv("DATABASE_URL"))
        db = client.fyp

        # Drop existing indexes first
        print("Dropping existing indexes if they exist...")
        drop_existing_indexes(db)

        # Create enhanced Product text index
        print("Creating new indexes...")
        db.Product.create_index([
            ("name", "text"),
            ("description", "text"),
            ("type", "text"),
            ("tags", "text"),
            ("brand", "text"),
            ("features", "text")
        ], 
        name="product_text_index",
        weights={
            "name": 10,
            "type": 8,
            "tags": 5,
            "brand": 4,
            "features": 3,
            "description": 1
        },
        default_language="english")

        # Create Brand index
        db.Brand.create_index([
            ("name", "text"),
            ("description", "text")
        ], 
        name="brand_text_index",
        weights={
            "name": 10,
            "description": 2
        })

        # Create Category index
        db.Category.create_index([
            ("name", "text"),
            ("description", "text"),
            ("tags", "text")
        ],
        name="category_text_index",
        weights={
            "name": 10,
            "tags": 5,
            "description": 2
        })

        # Create compound index for product filtering
        db.Product.create_index([
            ("type", 1),
            ("featured", -1),
            ("rating", -1)
        ], name="product_type_featured_rating_index")

        print("Successfully created all new indexes.")

    except Exception as e:
        print(f"Error creating text indexes: {str(e)}")
        sys.exit(1)

def verify_indexes():
    """Check if indexes exist with enhanced verification"""
    try:
        client = MongoClient(os.getenv("DATABASE_URL"))
        db = client.fyp
        
        required_indexes = {
            "Product": [
                "product_text_index",
                "product_type_featured_rating_index"
            ],
            "Brand": ["brand_text_index"],
            "Category": ["category_text_index"]
        }

        missing_indexes = []
        
        for collection, index_names in required_indexes.items():
            existing_indexes = db[collection].index_information()
            for index_name in index_names:
                if index_name not in existing_indexes:
                    missing_indexes.append(f"{collection}.{index_name}")

        if missing_indexes:
            print(f"Missing indexes: {', '.join(missing_indexes)}")
            return False
        
        print("All required indexes exist and are properly configured")
        return True

    except Exception as e:
        print(f"Error verifying indexes: {str(e)}")
        return False

if __name__ == "__main__":
    print("Setting up MongoDB indexes for enhanced search")
    
    create_text_indexes()
    
    print("\nVerifying indexes...")
    if not verify_indexes():
        print("\nIndex verification failed. Please check the error messages.")
        sys.exit(1)
    
    print("\nSetup completed successfully!")