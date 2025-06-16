import { checkRole } from '@/utils/roles'
import { redirect } from 'next/navigation'
import NumberCards from '@/components/admin/NumberCards'
import Navbar from '@/components/Navbar/Navbar'
import Footer from '@/components/ui/Footer'
import AdminDataTableServer from './AdminDataTableServer'

export default async function adminDashboard() {
  // Protect the page from users who are not admins
  const isadmin = await checkRole('admin')
  if (!isadmin) {
    redirect('/')
  }

  return (
    <>
      <div className="min-h-screen bg-white px-14 w-full">
      <Navbar />
        <div className="w-full my-8">
          <div className="">
            <h1 className="text-4xl font-extrabold text-primary mb-1 tracking-tight">
              Welcome,{' '}
              <span className="text-blue-700">Zohaib</span> 👋
            </h1>
            <p className="text-base text-gray-600 mt-1 mb-6">
              This is your control center. View statistics and approve cancellations. 
            </p>
          </div>
          <NumberCards />
          <AdminDataTableServer />
          {/* Table and other admin features will go here next */}
        </div>
      </div>
      <Footer />
    </>
  )
}