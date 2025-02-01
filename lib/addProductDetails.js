const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

const descriptions = {
  clothes: [
    "This premium-quality clothing item is crafted from the finest materials, ensuring a perfect blend of comfort and style. Designed for everyday wear, it provides an exceptional fit that complements any body type. Whether you're dressing up for a special occasion or looking for a casual outfit, this piece will make you stand out while keeping you comfortable all day long.",
    "Elevate your wardrobe with this stylish and comfortable clothing item, tailored to provide the perfect balance between fashion and functionality. Its breathable fabric ensures that you stay cool in warm weather, while its high-quality stitching guarantees long-lasting durability. A must-have piece for anyone who values both elegance and ease.",
    "Carefully designed with attention to detail, this clothing piece offers an ideal mix of sophistication and practicality. The premium materials used in its construction ensure a soft touch against the skin, making it perfect for all-day wear. Whether paired with casual or formal attire, this versatile item is a staple addition to any closet.",
    "Stay ahead of fashion trends with this chic and timeless clothing piece. Its sleek design and tailored fit make it a standout option for any occasion. Crafted for those who appreciate high-quality craftsmanship, this garment will keep you looking stylish while maintaining comfort and ease of movement throughout the day.",
    "Experience unmatched comfort with this beautifully designed clothing item, created to provide the perfect fit for every body type. With a blend of breathable fabric and a contemporary design, it ensures both functionality and sophistication. Whether you're going out for a casual meet-up or a formal event, this piece effortlessly adapts to your needs."
  ],
  beauty: [
    "Formulated with natural ingredients, this beauty product nourishes and revitalizes your skin, leaving it soft, supple, and radiant. Free from harsh chemicals, it ensures a gentle yet effective treatment that enhances your natural beauty. Suitable for all skin types, this luxurious formula hydrates and soothes, giving your skin the care it truly deserves.",
    "Indulge in the ultimate skincare experience with this premium beauty product, designed to bring out your skin’s natural glow. Its rich blend of nourishing ingredients penetrates deep into the skin, improving texture and elasticity over time. Whether you’re looking to hydrate, refresh, or rejuvenate, this product offers long-lasting results you can count on.",
    "Transform your skincare routine with this luxurious beauty product that deeply nourishes and protects your skin. Infused with vitamins and antioxidants, it works to repair damage while providing essential hydration. Its lightweight formula absorbs quickly, making it perfect for daily use, ensuring your skin stays smooth, healthy, and youthful-looking.",
    "Pamper yourself with this exceptional beauty product, crafted to enhance your natural features with a flawless finish. Whether used as part of a daily routine or for a special occasion, its powerful ingredients work together to refresh and hydrate, leaving your skin feeling silky soft and revitalized throughout the day.",
    "This beauty product is a game-changer for anyone looking to elevate their skincare regimen. With its innovative formula, it targets common skin concerns such as dryness, fine lines, and uneven texture, restoring a youthful glow. Its non-greasy and fast-absorbing texture makes it an effortless addition to any skincare routine."
  ],
  furniture: [
    "Expertly crafted from the finest materials, this furniture piece adds both style and functionality to your living space. Designed to offer durability and elegance, it seamlessly blends with any décor while providing a sturdy and comfortable experience. Whether placed in a modern or classic setting, its sophisticated appeal enhances the overall aesthetics of your home.",
    "Upgrade your home with this beautifully designed furniture piece that combines contemporary elegance with practical utility. Made from high-quality materials, it ensures longevity and resilience, making it a valuable investment for your space. Its sleek and ergonomic design maximizes comfort while elevating the visual appeal of your surroundings.",
    "Experience the perfect blend of comfort and style with this premium furniture item. Its solid construction and attention to detail make it an ideal addition to any room, offering both aesthetic charm and functional benefits. Whether used as a statement piece or a subtle accent, this furniture item effortlessly complements any setting.",
    "Designed for those who appreciate quality and craftsmanship, this furniture piece boasts a timeless appeal that enhances any home décor. Made from durable materials, it withstands daily use while maintaining its elegant charm. Its versatile design makes it a great choice for both traditional and modern interiors.",
    "Add a touch of sophistication to your space with this stylish and durable furniture item. Featuring a sleek design and premium craftsmanship, it effortlessly enhances your home’s ambiance. Whether used for comfort or decorative purposes, its exceptional build ensures long-lasting beauty and functionality."
  ],
  sports: [
    "Designed for athletes and sports enthusiasts, this high-quality sports equipment is engineered to enhance performance while providing durability for long-term use. Crafted with precision, it offers superior grip, stability, and comfort, ensuring you get the best out of every workout or game.",
    "Take your sporting experience to the next level with this top-tier equipment, built for both professionals and beginners alike. Its cutting-edge design and premium materials ensure reliability, allowing you to train harder and perform better without compromising on comfort.",
    "Built to withstand intense training sessions, this sports equipment is crafted from high-performance materials that guarantee resilience and durability. Whether you’re looking to improve your fitness or engage in competitive sports, this product is designed to help you excel in every aspect of your game.",
    "Perfect for individuals who are serious about their fitness goals, this sports equipment provides excellent support, comfort, and durability. Its ergonomic design ensures ease of use, making it suitable for a variety of sporting activities. Whether indoors or outdoors, this item delivers optimal performance every time.",
    "Achieve peak performance with this premium sports equipment, designed with precision and durability in mind. Featuring advanced technology, it enhances your training while providing maximum comfort and control. Whether for practice or competition, this gear is built to help you succeed."
  ],
  shoes: [
    "Crafted for both comfort and style, these premium shoes offer an unmatched wearing experience. Made from high-quality materials, they provide excellent breathability and support, making them perfect for both casual outings and formal occasions. Step out in confidence, knowing your footwear is designed for durability and elegance.",
    "Experience all-day comfort with these well-crafted shoes, featuring a soft insole and a sturdy yet flexible outsole. Whether you're on the move or standing for long hours, these shoes ensure your feet stay relaxed and supported. Their sleek design adds a touch of sophistication to any outfit.",
    "Designed to provide maximum support and comfort, these shoes are a perfect choice for any lifestyle. Their ergonomic construction ensures proper foot alignment, reducing fatigue and enhancing your overall walking experience. Whether for work or play, these shoes offer both durability and versatility.",
    "Step up your footwear game with these stylish and comfortable shoes. The breathable fabric allows for proper airflow, while the cushioned sole ensures superior shock absorption. Perfect for daily wear, these shoes effortlessly combine fashion and function to keep your feet happy all day long.",
    "Upgrade your shoe collection with this high-quality pair, designed for both casual and athletic wear. Featuring innovative technology for superior comfort, these shoes provide excellent grip, durability, and flexibility. Whether for running, walking, or a night out, they deliver exceptional performance and style."
  ],
  electronics: [
    "Stay ahead of the technology curve with this state-of-the-art electronic device, built to deliver superior performance and efficiency. Designed with the latest innovations, it offers a seamless user experience, making it an essential addition to your tech collection.",
    "Experience cutting-edge technology with this high-performance electronic device. Its sleek design and advanced features provide convenience and reliability, ensuring a smooth and efficient operation for everyday tasks.",
    "Built with precision and innovation, this electronic device offers exceptional speed and functionality. Whether for work, entertainment, or communication, it provides an intuitive and effortless user experience, meeting the demands of modern technology enthusiasts.",
    "Upgrade your tech experience with this innovative electronic device, engineered to deliver top-tier performance. With a user-friendly interface and robust design, it enhances productivity and entertainment, making it an indispensable gadget for your daily needs.",
    "This electronic device combines aesthetics with power, offering a sophisticated design along with advanced features. Whether for professional use or personal enjoyment, it ensures seamless performance and reliability, giving you the best of both worlds."
  ]
};


const features = {
  clothes: [
    ["Made from 100% cotton", "Available in multiple sizes", "Machine washable", "Comfortable fit", "Stylish design"],
    ["Breathable fabric", "Durable stitching", "Eco-friendly materials", "Soft and comfortable", "Trendy look"],
    ["Lightweight material", "Easy to care for", "Perfect for all seasons", "High-quality craftsmanship", "Versatile style"],
    ["Moisture-wicking fabric", "Quick-drying", "Anti-odor technology", "UV protection", "Four-way stretch"],
    ["Seamless design", "Tag-free comfort", "Reinforced seams", "Pre-shrunk", "Fade-resistant colors"]
  ],
  beauty: [
    ["Contains natural ingredients", "Suitable for all skin types", "Dermatologically tested", "Paraben-free", "Cruelty-free"],
    ["Moisturizing formula", "Long-lasting effect", "Non-greasy", "Hypoallergenic", "Rich in vitamins"],
    ["Fast-absorbing", "Enhances skin texture", "Reduces fine lines", "Brightens complexion", "Gentle on skin"],
    ["Anti-aging properties", "Improves skin elasticity", "Minimizes pores", "Hydrating", "Soothing"],
    ["Lightweight formula", "Non-comedogenic", "Fragrance-free", "Antioxidant-rich", "Calming effect"]
  ],
  furniture: [
    ["Made from high-quality wood", "Easy to assemble", "Durable and long-lasting", "Modern design", "Eco-friendly materials"],
    ["Sturdy construction", "Elegant finish", "Space-saving design", "Comfortable seating", "Versatile use"],
    ["Scratch-resistant surface", "Adjustable features", "Ergonomic design", "Timeless style", "Low maintenance"],
    ["Water-resistant finish", "Solid wood frame", "Soft cushioning", "Compact size", "Multi-functional"],
    ["Handcrafted details", "Sustainable materials", "Customizable options", "Weather-resistant", "Easy to clean"]
  ],
  sports: [
    ["Lightweight and durable", "Ergonomic design", "Suitable for all skill levels", "High-performance materials", "Enhanced grip"],
    ["Weather-resistant", "Portable and easy to carry", "Improves performance", "Comfortable to use", "High-quality build"],
    ["Designed for safety", "Boosts endurance", "Customizable settings", "Compact design", "User-friendly"],
    ["Shock-absorbing", "Non-slip surface", "Adjustable resistance", "Breathable material", "High-visibility"],
    ["Impact-resistant", "Flexible design", "Quick-drying", "Anti-microbial", "Enhanced stability"]
  ],
  shoes: [
    ["Made from premium leather", "Comfortable insole", "Durable outsole", "Breathable material", "Stylish design"],
    ["Water-resistant", "Slip-resistant sole", "Padded collar", "Flexible fit", "Lightweight construction"],
    ["Shock-absorbing", "Arch support", "Easy to clean", "Versatile style", "Long-lasting comfort"],
    ["Memory foam insole", "Anti-fatigue technology", "Seamless construction", "Reflective details", "Wide fit"],
    ["Temperature-regulating", "Odor control", "Quick-lace system", "Reinforced toe cap", "High-traction sole"]
  ],
  electronics: [
    ["Latest technology", "High-resolution display", "Long battery life", "Fast processing speed", "User-friendly interface"],
    ["Compact design", "Energy-efficient", "Multiple connectivity options", "Advanced security features", "High-quality sound"],
    ["Touchscreen functionality", "Expandable storage", "Wireless capabilities", "Robust build", "Sleek design"],
    ["Voice control", "Smart home integration", "Water-resistant", "Quick charging", "Customizable settings"],
    ["Multi-device compatibility", "Noise-canceling", "Ergonomic design", "High-speed data transfer", "Durable construction"]
  ]
};

async function addProductDetails() {
  try {
    const products = await prisma.product.findMany({
      include: {
        category: true,
      },
    });

    for (const product of products) {
      const category = product.category ? product.category.name.toLowerCase() : 'unknown';

      if (descriptions[category] && features[category]) {
        const description = descriptions[category][Math.floor(Math.random() * descriptions[category].length)];
        const productFeatures = features[category][Math.floor(Math.random() * features[category].length)];

        await prisma.product.update({
          where: { id: product.id },
          data: {
            description,
            features: productFeatures,
          },
        });

        console.log(`Updated product ${product.id} with details`);
      } else {
        console.warn(`Product ${product.id} does not belong to a known category`);
      }
    }

    console.log('Product details added successfully.');
  } catch (error) {
    console.error('Error adding product details:', error);
  } finally {
    await prisma.$disconnect();
  }
}

addProductDetails()
  .catch(e => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });