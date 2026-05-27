import { ThemeProvider } from "./components/ThemeProvider";
import BgLogo from "./components/BgLogo";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Services from "./components/Services";
import Brands from "./components/Brands";
import About from "./components/About";
import Testimonials from "./components/Testimonials";
import Booking from "./components/Booking";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import ThemeToggle from "./components/ThemeToggle";

export default function Home() {
  return (
    <ThemeProvider>
      {/* Fixed animated background logo — z-index:0, behind everything */}
      <BgLogo />

      <Navbar />
      <ThemeToggle />

      <main className="relative z-10">
        <Hero />
        <Services />
        <Brands />
        <About />
        <Testimonials />
        <Booking />
        <Contact />
      </main>

      <Footer />
    </ThemeProvider>
  );
}
