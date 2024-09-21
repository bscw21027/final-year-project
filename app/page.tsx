import Brands from "@/components/Brands/Brands";
import Categories from "@/components/Categories/Categories";
import Hero from "@/components/Hero/Hero";
import Navbar from "@/components/Navbar/Navbar";
import Popular from "@/components/Popular/Popular";

export default function Home() {
  return (
      <div className="px-14">
        <Navbar />
        <Hero />
        <Categories />
        <Popular />
        <Brands />
      </div>
  );
}
