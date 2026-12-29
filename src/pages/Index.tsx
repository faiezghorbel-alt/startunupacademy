import Header from "@/components/Header";
import Footer from "@/components/Footer";
import HomeHero from "@/components/home/HomeHero";
import HomePillars from "@/components/home/HomePillars";
import HomeMore from "@/components/home/HomeMore";

/** Home: incubation path, tests and support first; courses come last, as a support. */
const Index = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <HomeHero />
        <HomePillars />
        <HomeMore />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
