import Header from "@/components/landing/Header";
import Hero from "@/components/landing/Hero";
import Services from "@/components/landing/Services";
import WhyChooseUs from "@/components/landing/WhyChooseUs";
import Process from "@/components/landing/Process";
import Projects from "@/components/landing/Projects";
import Reviews from "@/components/landing/Reviews";
import ServiceAreas from "@/components/landing/ServiceAreas";
import FAQ from "@/components/landing/FAQ";
import FinalCTA from "@/components/landing/FinalCTA";
import Footer from "@/components/landing/Footer";
import ChatWidget from "@/components/ai-assistant/ChatWidget";

export default function HomePage() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Services />
        <WhyChooseUs />
        <Process />
        <Projects />
        <Reviews />
        <ServiceAreas />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
      <ChatWidget />
    </>
  );
}
