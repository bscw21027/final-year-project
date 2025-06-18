const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

// Map of color keywords to color values
const colorKeywords = [
  { keyword: 'maroon', color: 'Maroon' },
  { keyword: 'olive', color: 'Olive' },
  { keyword: 'grey', color: 'Grey' },
  { keyword: 'gray', color: 'Grey' },
  { keyword: 'purple', color: 'Purple' },
  { keyword: 'blue', color: 'Blue' },
  { keyword: 'white', color: 'White' },
  { keyword: 'black', color: 'Black' },
  { keyword: 'fawn', color: 'Fawn' },
  { keyword: 'green', color: 'Green' },
  { keyword: 'suave', color: 'Purple' }, // Example: Suave Purple
  { keyword: 'copper', color: 'Copper' },
  { keyword: 'brown', color: 'Brown' },
  { keyword: 'red', color: 'Red' },
  { keyword: 'yellow', color: 'Yellow' },
  { keyword: 'pink', color: 'Pink' },
  { keyword: 'orange', color: 'Orange' },
  { keyword: 'navy', color: 'Navy' },
  { keyword: 'beige', color: 'Beige' },
  { keyword: 'charcoal', color: 'Charcoal' },
  { keyword: 'cable', color: 'Grey' }, // e.g. "Cable Knit" is usually grey
  // Add more as needed
];

function extractColorsFromName(name) {
  const lower = name.toLowerCase();
  const found = colorKeywords.filter(({ keyword }) => lower.includes(keyword));
  // Return unique color values
  return [...new Set(found.map(f => f.color))];
}

async function fixShirtColors() {
  // Get the clothes category id
  const clothesCategory = await prisma.category.findFirst({ where: { name: { contains: 'clothes', mode: 'insensitive' } } });
  if (!clothesCategory) {
    console.error('Clothes category not found.');
    return;
  }
  const products = await prisma.product.findMany({ where: { categoryId: clothesCategory.id } });
  let updated = 0;
  for (const product of products) {
    const colors = extractColorsFromName(product.name);
    if (colors.length > 0 && JSON.stringify(product.color) !== JSON.stringify(colors)) {
      await prisma.product.update({ where: { id: product.id }, data: { color: colors } });
      console.log(`Updated product ${product.id} (${product.name}) with color(s): ${colors.join(', ')}`);
      updated++;
    }
  }
  if (updated === 0) {
    console.log('No products needed color updates.');
  } else {
    console.log(`Updated ${updated} products with correct colors.`);
  }
  await prisma.$disconnect();
}

fixShirtColors();
