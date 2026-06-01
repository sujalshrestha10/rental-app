import Hero from "../components/home/hero";
import Navbar from "../components/navbar/Navbar";
import { navbarFont } from "../styles/fonts/font";
import FeaturedVehicles from "../components/home/FeaturedVehicles";
import WhyChooseUs from "../components/home/WhyChooseUs";
import HowItWorks from "../components/home/HowItWorks";
import Footer from "../components/home/Footer";
export default function Home() {
  return (
    <>
      <main className={navbarFont.className}>
        <div>
          <Navbar />
          <Hero />
          <FeaturedVehicles />
          <WhyChooseUs />
          <HowItWorks />
          <Footer />
        </div>
      </main>
    </>
  );
}
