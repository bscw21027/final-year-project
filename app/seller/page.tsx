import { checkRole } from '@/utils/roles'
import { redirect } from 'next/navigation'

export default async function SellerDashboard() {
  // Protect the page from users who are not sellers
  const isSeller = await checkRole('seller')
  if (!isSeller) {
    redirect('/')
  }

  return <p>This is the protected seller dashboard restricted to users with the `seller` role.</p>
}