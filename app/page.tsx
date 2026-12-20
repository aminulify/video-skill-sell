import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import VideoGallery from "@/components/VideoGallery";
import Modules from "@/components/Modules";
import Payment from "@/components/Payment";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <VideoGallery />
        <Modules />
        <Payment />
      </main>
      <Footer />
    </>
  );
}
