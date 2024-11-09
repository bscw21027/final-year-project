import Brands from "@/components/Brands/Brands";
import Categories from "@/components/Categories/Categories";
import Hero from "@/components/Hero/Hero";
import NewArrivals from "@/components/NewArrivals/NewArrivals";
import Popular from "@/components/Popular/Popular";
import Recommended from "@/components/Recommended/Recommended";

export default function Home() {
  return (
    <>
      <div>
        <Hero />
        <Categories />
        <NewArrivals />
        <Popular />
        <Recommended />
        <Brands />
      </div>
    </>
  );
}