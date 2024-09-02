import Hero from "@/components/Hero/Hero";
import Navbar from "@/components/Navbar/Navbar";

export default function Home() {
  return (
      <div className="px-14">
        <Navbar />
        <Hero />
        {/* <main className="bg-primary">
          <h1 className="text-3xl text-primary-foreground">Hello, World!</h1>
        </main> */}
      </div>
  );
}
