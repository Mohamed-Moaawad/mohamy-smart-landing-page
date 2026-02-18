import Header from '@/components/header/Header';
import FeaturesSection from '@/components/featuresSection/FeaturesSection';
import HeroSection from '@/components/heroSection/HeroSection';
import HowToUseSection from '@/components/howToUseSection/HowToUseSection';
import WhoWeAreSection from '@/components/whoWeAreSection/WhoWeAreSection';
import PricingPlans from '@/components/pricingPlans/PricingPlans';
import TestimonialsSection from '@/components/testimonialsSection/TestimonialsSection';
import ContactSection from '@/components/contactSection/ContactSection';
import CallToAction from '@/components/callToAction/CallToAction';
import Footer from '@/components/footer/Footer';
import AboutSection from '@/components/aboutSection/AboutSection';



export default function Home() {
  return (
    <main>
      <Header />
      <HeroSection />
      <AboutSection />
      <FeaturesSection />
      <WhoWeAreSection />
      <HowToUseSection />
      <PricingPlans />
      <TestimonialsSection />
      <ContactSection />
      <CallToAction />
      <Footer />
    </main>
  );
};