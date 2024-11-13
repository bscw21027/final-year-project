import CategoriesBreadcrumbs from "@/components/CategoriesPage/ui/CategoriesBreadcrumbs";
import Navbar from "@/components/Navbar/Navbar";
import Footer from "@/components/ui/Footer";

export default function CategoryLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <div className="px-16"> 
          <Navbar />
          <CategoriesBreadcrumbs />
          {children}
      </div>
      <Footer />
    </>
  );
}