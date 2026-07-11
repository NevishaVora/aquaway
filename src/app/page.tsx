import About from "../components/home/About";
import Contact from "../components/home/Contact";
import Features from "../components/home/Features";
import Hero from "../components/home/Hero";
import Industries from "../components/home/Industries";
import Process from "../components/home/Process";
import Products from "../components/home/Products";
import Stats from "../components/home/Stats";
import Testimonials from "../components/home/Testimonials";
import WhyChoose from "../components/home/WhyChoose";
import "../app/globals.css"
import Services from "../components/home/Services";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Features />
      <Products />
      {/* <WhyChoose /> */}
      <Services />
      <Stats />
      {/* <Process />
      <Industries /> */}
      <Testimonials />
      <Contact />
    </>
  );
}