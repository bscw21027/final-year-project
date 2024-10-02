import CategoriesBreadcrumbs from "@/components/CategoriesPage/ui/CategoriesBreadcrumbs";
import Navbar from "@/components/Navbar/Navbar";
import Footer from "@/components/ui/Footer";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <div className="px-14">
          <Navbar />
          <CategoriesBreadcrumbs />
          {children}
      </div>
      <Footer />
    </>
  );
}
