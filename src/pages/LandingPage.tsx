import React, { useState } from 'react';
import { Box } from '@chakra-ui/react';
import { Hero } from '../components/Hero';
import { ValueProposition } from '../components/ValueProposition';
import { Features } from '../components/Features';
import { TargetAudience } from '../components/TargetAudience';
import { PricingSection } from '../components/PricingSection';
import { SocialProof } from '../components/SocialProof';
import { PackageDetails } from '../components/PackageDetails';
import { Commitments } from '../components/Commitments';
import { FinalCTA } from '../components/FinalCTA';
import { Footer } from '../components/Footer';
import { PaymentModal } from '../components/PaymentModal';
export function LandingPage() {
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);
  const handleBuyNow = () => {
    setIsPaymentModalOpen(true);
  };
  return <Box minH="100vh" w="full" overflowX="hidden">
      <Hero onBuyClick={handleBuyNow} />
      <ValueProposition />
      <Features />
      <TargetAudience />
      <PricingSection />
      <SocialProof />
      <PackageDetails onBuyClick={handleBuyNow} />
      <Commitments />
      <FinalCTA onBuyClick={handleBuyNow} />
      <Footer />

      <PaymentModal isOpen={isPaymentModalOpen} onClose={() => setIsPaymentModalOpen(false)} />
    </Box>;
}