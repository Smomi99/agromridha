import About from "@/components/About";
import Contact from "@/components/Contact";
import FishGrid from "@/components/FishGrid";
import Follow from "@/components/Follow";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Nav from "@/components/Nav";
import Owner from "@/components/Owner";
import Tips from "@/components/Tips";
import VideoSeries from "@/components/VideoSeries";
import WhatsAppFloat from "@/components/WhatsAppFloat";

export default function Home() {
  return (
    <>
      <Nav />
      <Hero />
      <main>
        <About />
        <Owner />
        <FishGrid />
        <VideoSeries />
        <Tips />
        <Follow />
        <Contact />
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
