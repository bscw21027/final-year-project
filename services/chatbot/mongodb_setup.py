import os
from pymongo import MongoClient
from dotenv import load_dotenv
import sys
import logging
from typing import Dict, List

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(levelname)s - %(message)s',
    handlers=[
        logging.StreamHandler(sys.stdout)
    ]
)
logger = logging.getLogger(__name__)

load_dotenv()

def get_database_connection():
    """Establish and return database connection"""
    try:
        client = MongoClient(os.getenv("DATABASE_URL"), connectTimeoutMS=5000)
        client.admin.command('ping')  # Test connection
        return client.fyp
    except Exception as e:
        logger.error(f"Database connection failed: {str(e)}")
        sys.exit(1)

def drop_existing_indexes(db) -> Dict[str, List[str]]:
    """
    Drop existing indexes if they exist
    Returns dictionary of dropped indexes by collection
    """
    collections_indexes = {
        "Product": ["product_text_index", "product_type_featured_rating_index"],
        "Brand": ["brand_text_index"],
        "Category": ["category_text_index"]
    }
    
    dropped_indexes = {collection: [] for collection in collections_indexes}
    
    for collection, index_names in collections_indexes.items():
        for index_name in index_names:
            try:
                db[collection].drop_index(index_name)
                dropped_indexes[collection].append(index_name)
                logger.info(f"Dropped index {collection}.{index_name}")
            except Exception as e:
                if "index not found" in str(e):
                    continue
                logger.warning(f"Error dropping index {collection}.{index_name}: {str(e)}")
    
    return dropped_indexes

def create_product_indexes(db) -> bool:
    """Create all indexes for Product collection"""
    try:
        # Text index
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
        default_language="english",
        background=True)  # Build in background

        # Compound index
        db.Product.create_index([
            ("type", 1),
            ("featured", -1),
            ("rating", -1)
        ], 
        name="product_type_featured_rating_index",
        background=True)

        logger.info("Created Product indexes successfully")
        return True
    except Exception as e:
        logger.error(f"Error creating Product indexes: {str(e)}")
        return False

def create_brand_indexes(db) -> bool:
    """Create indexes for Brand collection"""
    try:
        db.Brand.create_index([
            ("name", "text"),
            ("description", "text")
        ], 
        name="brand_text_index",
        weights={
            "name": 10,
            "description": 2
        },
        default_language="english",
        background=True)
        
        logger.info("Created Brand indexes successfully")
        return True
    except Exception as e:
        logger.error(f"Error creating Brand indexes: {str(e)}")
        return False

def create_category_indexes(db) -> bool:
    """Create indexes for Category collection"""
    try:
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
        },
        default_language="english",
        background=True)
        
        logger.info("Created Category indexes successfully")
        return True
    except Exception as e:
        logger.error(f"Error creating Category indexes: {str(e)}")
        return False

def create_all_indexes(db) -> bool:
    """Create all required indexes"""
    success = True
    
    if not create_product_indexes(db):
        success = False
    if not create_brand_indexes(db):
        success = False
    if not create_category_indexes(db):
        success = False
    
    return success

def verify_indexes(db) -> bool:
    """Check if indexes exist with detailed verification"""
    required_indexes = {
        "Product": [
            "product_text_index",
            "product_type_featured_rating_index"
        ],
        "Brand": ["brand_text_index"],
        "Category": ["category_text_index"]
    }

    all_indexes_valid = True
    
    for collection, index_names in required_indexes.items():
        try:
            existing_indexes = db[collection].index_information()
            
            for index_name in index_names:
                if index_name not in existing_indexes:
                    logger.error(f"Missing index: {collection}.{index_name}")
                    all_indexes_valid = False
                else:
                    logger.debug(f"Found index: {collection}.{index_name}")
                    
        except Exception as e:
            logger.error(f"Error checking {collection} indexes: {str(e)}")
            all_indexes_valid = False
    
    return all_indexes_valid

def main():
    logger.info("Starting MongoDB index setup")
    
    try:
        db = get_database_connection()
        
        # Drop existing indexes
        logger.info("Dropping existing indexes if they exist...")
        drop_existing_indexes(db)
        
        # Create new indexes
        logger.info("Creating new indexes...")
        if not create_all_indexes(db):
            logger.error("Failed to create some indexes")
            sys.exit(1)
        
        # Verify
        logger.info("Verifying indexes...")
        if not verify_indexes(db):
            logger.error("Index verification failed")
            sys.exit(1)
            
        logger.info("✅ Setup completed successfully!")
        
    except Exception as e:
        logger.error(f"Setup failed: {str(e)}")
        sys.exit(1)

if __name__ == "__main__":
    main()
