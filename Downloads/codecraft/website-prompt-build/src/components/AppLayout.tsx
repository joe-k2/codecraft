import React from 'react';
import Navigation from './Navigation';
import HeroSection from './HeroSection';
import HowItWorks from './HowItWorks';
import FeaturedFundis from './FeaturedFundis';
import TestimonialsSection from './TestimonialsSection';
import TrustSection from './TrustSection';
import PricingSection from './PricingSection';
import CTASection from './CTASection';
import Footer from './Footer';

const AppLayout: React.FC = () => {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      <main>
        <HeroSection />
        <HowItWorks />
        <FeaturedFundis />
        <TrustSection />
        <TestimonialsSection />
        <PricingSection />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
};

export default AppLayout;
