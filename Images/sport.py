import os
import json
import requests
from selenium import webdriver
from selenium.webdriver.common.by import By
from selenium.webdriver.chrome.options import Options  
from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC
from selenium.common.exceptions import NoSuchElementException


# Set up Chrome options for headless mode
chrome_options = Options()
chrome_options.add_argument("--headless")  # Enable headless mode
chrome_options.add_argument("--disable-gpu")  # Disable GPU rendering
chrome_options.add_argument("--enable-unsafe-swiftshader")
chrome_options.add_argument("--no-sandbox")  # Add this flag to avoid sandbox issues in some environments

# Initialize Selenium WebDriver (Chrome in this case)
driver = webdriver.Chrome(options=chrome_options)

# List of product URLs to process
urls = [
    'https://www.nike.com/t/locker-iridescent-swim-bag-DGhCNr/NESSA209-958'
]

# Function to download image
def download_image(image_url, filename):
    img_data = requests.get(image_url).content
    with open(filename, 'wb') as handler:
        handler.write(img_data)

# Generate next product ID by extracting the existing IDs
def generate_product_id(data):
    # Get all product IDs from the existing JSON file
    existing_ids = []
    
    # Loop through each category in the data and collect IDs from the products
    for category in data:
        if 'products' in category:
            for product in category['products']:
                # Ensure 'id' exists before appending
                if 'id' in product:
                    existing_ids.append(product['id'])
    
    # Extract numeric part from IDs (assuming format like 'sport001', 'sport002', etc.)
    id_numbers = []
    for product_id in existing_ids:
        try:
            # Extract number from product ID (e.g., sport001 -> 1)
            id_numbers.append(int(product_id.replace('sport', '')))
        except ValueError:
            continue  # Skip IDs that do not match the expected format
    
    # Find the highest number and generate the next ID
    if id_numbers:
        next_id = max(id_numbers) + 1
    else:
        next_id = 1  # Start from 1 if no IDs exist
    
    return f'sport{next_id:03d}'


# Iterate through each URL
for url in urls:
    driver.get(url)

    # Wait for the close button to be visible and clickable
    close_button = WebDriverWait(driver, 3).until(
        EC.element_to_be_clickable((By.CSS_SELECTOR, "button[aria-label='Close Pop Up']"))
    )
    close_button.click()

    # Extract product data using Selenium (customize selectors based on page structure)
    product_name = driver.find_element(By.ID, 'pdp_product_title').text.strip()
    type = driver.find_element(By.ID, 'pdp_product_subtitle').text.strip()
    current_price = driver.find_element(By.CSS_SELECTOR, 'span[data-testid="currentPrice-container"]').text.strip()
    try:
        initial_price = driver.find_element(By.CSS_SELECTOR, 'span[data-testid="initialPrice-container"]').text.strip()
    except NoSuchElementException:
        initial_price = ''  # If not found, set initial_price to None
    sizes = [
        size.text.strip()
        for size in driver.find_elements(By.CSS_SELECTOR, 'div[data-testid="pdp-grid-selector-item"] label')
        if 'disabled' not in size.find_element(By.XPATH, './parent::div').get_attribute('class')
    ]
    # Wait for the product details to be visible
    WebDriverWait(driver, 10).until(
        EC.presence_of_element_located((By.CSS_SELECTOR, '[data-testid="benefit-list"]'))
    )

    # Extract all the list items under the 'benefit-list' section
    benefit_list_items = driver.find_elements(By.CSS_SELECTOR, 'ul[data-testid="benefit-list"] li')

    # Check if there are enough items and extract the second item (index 1)
    if len(benefit_list_items) >= 2:
        material = benefit_list_items[1].text.strip()  # Second bullet point
    else:
        material = None

    colors = [color.get_attribute('alt') for color in driver.find_elements(By.CSS_SELECTOR, 'div#colorway-picker-container img')]
    # If colors list is empty, extract color description from fallback HTML element
    if not colors:
        try:
            color_description = driver.find_element(By.CSS_SELECTOR, 'li[data-testid="product-description-color-description"]').text.replace('Shown: ', '').strip()
            colors = [color_description]  # Add the fallback color description to the colors list
        except NoSuchElementException:
            colors = []  # If the fallback color element is also not found, set colors to empty

    # Ensure colors is not empty
    if not colors:
        colors = ['No color description available']  # Provide a default value if no color found
    
    images = [img.get_attribute('src') for img in driver.find_elements(By.CSS_SELECTOR, 'ul[data-testid="mobile-image-carousel-list"] img')]

    # Create a folder named after the product to store the images
    product_folder = f'./{product_name.replace(" ", "_")}_images'
    os.makedirs(product_folder, exist_ok=True)

    # Download images 
    other_images_filenames = []
    for idx, image in enumerate(images):
        file_extension = image.split('.')[-1]
        if idx == 0:
            # Download main image
            main_image_filename = os.path.join(product_folder, f'{product_name}_main.{file_extension}')
            download_image(image, main_image_filename)  # Call download function for main image
        else:
            # Download other images
            other_image_filename = os.path.join(product_folder, f'{product_name}_other_{idx}.{file_extension}')
            download_image(image, other_image_filename)  # Call download function for other images
            other_images_filenames.append(other_image_filename)

    # Read existing data.json file
    with open('data.json', 'r') as file:
        data = json.load(file)

    # Generate the next product ID
    product_id = generate_product_id(data)

    # Logic to handle prices
    if initial_price:
        price = float(initial_price.replace('$', '').replace(',', ''))  # Convert to float after cleaning the value
        discountPrice = float(current_price.replace('$', '').replace(',', ''))  # Convert to float after cleaning the value
    else:
        price = float(current_price.replace('$', '').replace(',', ''))  # If no initial price, set current price as price
        discountPrice = None  # No discount price in this case

    # Create a dictionary for the product data
    product_data = {
        "id": product_id,  # Use the generated ID
        "name": product_name,
        "specifications" : {
            "material": material,
            "size": sizes
        },
        "color": colors,
        "type": type,  # Adjust type based on logic
        "price": price,  # Remove currency symbol if needed
        "discountPrice": discountPrice,  # if there’s a discount
        "brand": "Nike",  # Update brand info based on the page
        "images": {
            "main": main_image_filename,
            "others": other_images_filenames  # List of other image filenames
        },
        "tags": ["New"],
        "featured": True
    }

    # Ensure we're working with the first item in the list, which contains 'products'
    product_list = data[0].get('products', [])

    # Append the new product data
    product_list.append(product_data)

    # Update the 'products' list in the first dictionary in the JSON structure
    data[0]['products'] = product_list

    # Write updated data back to data.json
    with open('data.json', 'w') as file:
        json.dump(data, file, indent=4)

    print(f"Product {product_name} with ID {product_id} added to data.json")


# Close the browser
driver.quit()
