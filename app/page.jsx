import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import WhyPitch from "@/components/WhyPitch";
import Payoff from "@/components/Payoff";
import HowTo from "@/components/HowTo";
import Testimonials from "@/components/Testimonials";
import Toolkit from "@/components/Toolkit";
import LaunchApp from "@/components/LaunchApp";
import FAQ from "@/components/FAQ";
import Footer from "@/components/Footer";
import Integrations from "@/components/Integrations";
import TemplatesGallery from "@/components/TemplatesGallery";

export default function Home() {
  return (
    <main className="overflow-x-hidden">
      <Nav />
      <Hero />
      <WhyPitch />
      <Payoff />
      <HowTo />
      <Integrations />
      <TemplatesGallery />
      <Testimonials />
      <Toolkit />
      <LaunchApp />
      <FAQ />
      <Footer />
    </main>
  );
}
