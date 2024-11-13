import Brands from "@/components/Brands/Brands";
import Categories from "@/components/Categories/Categories";
import Hero from "@/components/Hero/Hero";
import Navbar from "@/components/Navbar/Navbar";
import NewArrivals from "@/components/NewArrivals/NewArrivals";
import Popular from "@/components/Popular/Popular";
import Recommended from "@/components/Recommended/Recommended";
import Footer from "@/components/ui/Footer";

export default function Home() {
  return (
    <>
      <div className="px-14">
        <Navbar />
        <Hero />
        <Categories />
        <NewArrivals />
        <Popular />
        <Recommended />
        <Brands />
        <Footer />
      </div>
    </>
  );
}