import Navigation from "@/components/Navigation";
import HeroSection from "@/components/HeroSection";
import SegmentsSection from "@/components/SegmentsSection";
import SOBSection from "@/components/SOBSection";
import AboutSection from "@/components/AboutSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />
      <main>
        <HeroSection />
        <SegmentsSection />
        <SOBSection />
        <AboutSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
