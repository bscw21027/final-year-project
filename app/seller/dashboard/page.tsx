import Navbar from '@/components/Navbar/Navbar';
import Footer from '@/components/ui/Footer';
import dynamic from 'next/dynamic';

const SellerDashboardClient = dynamic(() => import('./SellerDashboardClient'), { ssr: false });

export default function SellerDashboardPage() {
  return (
    <>
        <div className="min-h-screen flex flex-col px-14 ">
        <Navbar />
        <SellerDashboardClient />
        </div>
        <Footer />
    </>
  );
}
