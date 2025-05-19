import { checkRole } from '@/utils/roles'
import { redirect } from 'next/navigation'

export default async function adminDashboard() {
  // Protect the page from users who are not admins
  const isadmin = await checkRole('admin')
  if (!isadmin) {
    redirect('/')
  }

  return <p>This is the protected admin dashboard restricted to users with the `admin` role.</p>
}