import FeatureHighlights from "../../components/landing/FeatureHighlights";
import Hero from "../../components/landing/Hero";
import Navbar from "../../components/landing/Navbar";
import AboutSection from "../../components/landing/AboutSection";
import RoleOverview from "../../components/landing/RoleOverview";
import FAQSection from "../../components/landing/FAQSection";
import UserGuideSection from "../../components/landing/UserGuideSection";
import CTASection from "../../components/landing/CTASection";
import Footer from "../../components/landing/Footer";
import "../../components/landing/Landing.css";

export default function LandingPage() {
  return (
    <div className="app">
      <Navbar />

      <main>
        <Hero />
        <FeatureHighlights />
        <AboutSection />
        <RoleOverview />
        <UserGuideSection />
        <FAQSection />
        <CTASection />
      </main>

      <Footer />
    </div>
  );
}
