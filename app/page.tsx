import Brands from "@/components/Brands/Brands";
import Categories from "@/components/Categories/Categories";
import Hero from "@/components/Hero/Hero";
import Navbar from "@/components/Navbar/Navbar";
import NewArrivalsProducts from "@/components/NewArrivals/NewArrivalsProducts";
import PopularProducts from "@/components/Popular/PopularProducts";
import SaleProducts from "@/components/Sale/SaleProducts";
import Recommended from "@/components/Recommended/Recommended";
import Footer from "@/components/ui/Footer";

export default function Home() {
  return (
    <>
      <div className="px-14">
        <Navbar />
        <Hero />
        <Categories />
        <NewArrivalsProducts />
        <SaleProducts />
        <PopularProducts />
        <Recommended />
        <Brands />
      </div>
      <Footer />
    </>
  );
}