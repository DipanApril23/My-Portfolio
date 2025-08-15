import { Toaster } from "react-hot-toast";
import NavBar from "./components/NavBar.jsx";
import Experience from "./sections/Experience.jsx";
import FeatureCards from "./sections/FeatureCards.jsx";
import Hero from "./sections/Hero.jsx";
import LogoShowcase from "./sections/LogoShowcase.jsx";
import ResumeSection from "./sections/ResumeSection.jsx";
import ShowcaseSection from "./sections/ShowcaseSection.jsx";
import TechStack from "./sections/TechStack.jsx";
import Testimonials from "./sections/Testimonials.jsx";
import Contact  from "./sections/Contact.jsx";
import Footer from "./sections/Footer.jsx";
const App = () => {
  return (
    <>
      <NavBar />
      <Hero />
      <ShowcaseSection />
      <LogoShowcase />
      <FeatureCards />
      <Experience />
      <TechStack />
      <Testimonials />
      <ResumeSection />
      <Contact />
      <Footer />
      <Toaster position="bottom-left" />
    </>
  );
};

export default App;
