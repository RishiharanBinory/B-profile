import Hero from "./components/hero/Hero";
import About from "./components/about/About";
import Services from "./components/services/Services";
import Work from "./components/work/Work";
import Reviews from "./components/reviews/Reviews";
import Faq from "./components/faq/Faq";
import Process from "./components/process/Process";
import Standards from "./components/standards/Standards";
import Founders from "./components/founders/Founders";
import TechStack from "./components/tech/TechStack";
import Cta from "./components/cta/Cta";
import Footer from "./components/footer/Footer";
import Nav from "./components/nav/Nav";

export default function Home() {
  return (
    <>
    <Nav />
      <main>
        <Hero />
        <About />
        <Services />
        <Work />
        <Reviews />
        
        <Process />
        <Standards />
        <Founders />
        <Faq />
        <TechStack />
        <Cta />
      </main>
      <Footer />
    </>
  );
}