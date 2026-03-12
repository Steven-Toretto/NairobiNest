import Navbar from "../assets/components/Navbar";
import Hero from "../assets/components/Hero";
import PropType from "../assets/components/PropType";
import PropBuy from "../assets/components/PropBuy";
import PropRent from "../assets/components/PropRent";
import Contact from "../assets/components/Contact";
import Footer from "../assets/components/Footer";


export default function Home() {
  return (
    <div>
      <Navbar />
      <Hero />
      <PropType/>
      <PropBuy/>
      <PropRent/>
      <Contact/>
      <Footer/>
      {/* Later: FilterBar + PropertyGrid */}
    </div>
  );
}
