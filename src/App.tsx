import "./App.css";
import ContactBooking from "./components/sections/ContactBooking";
import Footer from "./components/sections/Footer";
import HarshReality from "./components/sections/HarshReality";
import Hero from "./components/sections/hero";
import HowWeHelp from "./components/sections/HowWeHelp";
import Navbar from "./components/sections/Navbar";
import OurApproach from "./components/sections/OurApproach";
import Services from "./components/sections/Services";
import Statistics from "./components/sections/Statistics";
import WhyChoose from "./components/sections/WhyChoose";

function App() {
  return (
    <>
      <div>
        <Navbar />
        <Hero />
      </div>
      <div>
        <Statistics />
        <WhyChoose />
        <Services />
        <OurApproach />
        <HarshReality />
        <HowWeHelp />
        <ContactBooking />
        <Footer />
      </div>
    </>
  );
}

export default App;
