import { prisma } from '@/lib/prisma';

/**
 * Given a productId and a customerId, fetch the product, find the seller for the product's brand, and return the seller and a unique roomId for the conversation.
 * @param productId string (MongoDB ObjectId as string)
 * @param customerId string (MongoDB ObjectId as string)
 * @returns { seller: User, roomId: string, product: Product } | null
 */
export async function getSellerAndRoomForProduct(productId: string, customerId: string) {
  console.log('Looking for product:', productId);
  const product = await prisma.product.findUnique({
    where: { id: productId },
  });
  console.log('Product found:', product);

  if (!product) return null;

  // Debug: log all sellers with seller: true
//   const allSellers = await prisma.user.findMany({ where: { seller: true } });
//   console.log('All sellers with seller: true:', allSellers.map(u => ({ id: u.id, brandName: u.brandName })));

//   // Debug: log all sellers with matching brandName
//   const brandSellers = await prisma.user.findMany({ where: { seller: true, brandName: product.brand } });
//   console.log('Sellers with brandName ==', product.brand, ':', brandSellers.map(u => ({ id: u.id, brandName: u.brandName })));

  // 2. Find the seller user for this brand
  const seller = await prisma.user.findFirst({
    where: {
      seller: true,
      brandName: product.brand,
    },
  });
  console.log('Seller found:', seller);

  if (!seller) return null;

  const roomId = `seller-${seller.id}-customer-${customerId}`;
  return {
    seller,
    roomId,
    product,
  };
}
