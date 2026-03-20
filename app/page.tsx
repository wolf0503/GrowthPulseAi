import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import FeaturesSection from '@/components/FeaturesSection';
import SocialProof from '@/components/SocialProof';
import PricingSection from '@/components/PricingSection';
import LeadCaptureForm from '@/components/LeadCaptureForm';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="flex flex-col min-h-screen">
      <Navbar />
      <HeroSection />
      <FeaturesSection />
      <SocialProof />
      <PricingSection />
      <LeadCaptureForm />
      <Footer />
    </main>
  );
}
