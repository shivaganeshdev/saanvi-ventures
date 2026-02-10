

import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import ServiceHero from '@/components/service-templates/ServiceHero';
import ProcessSection from '@/components/service-templates/ProcessSection';
import BenefitsGrid from '@/components/service-templates/BenefitsGrid';
import TrustSection from '@/components/service-templates/TrustSection';
import CTA from '@/components/sections/CTA';
import AnimatedSection from '@/components/ui/AnimatedSection';

export const metadata = {
  title: 'Real Estate Services | Elevate',
  description: 'Premium property services for residential, commercial, and investment opportunities.',
};

const processSteps = [
  { number: '01', title: 'Consultation', description: 'Understand your requirements, budget, and investment goals in detail.' },
  { number: '02', title: 'Property Search', description: 'Curated selection of properties matching your specific criteria.' },
  { number: '03', title: 'Due Diligence', description: 'Comprehensive verification of legal, financial, and structural aspects.' },
  { number: '04', title: 'Transaction', description: 'End-to-end support through negotiation, documentation, and registration.' },
];

const benefits = [
  { title: 'Premium Listings', description: 'Exclusive access to high-quality residential and commercial properties.', icon: <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" /></svg> },
  { title: 'Investment Advisory', description: 'Expert guidance on property investments for long-term value appreciation.', icon: <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" /></svg> },
  { title: 'Legal Expertise', description: 'Thorough documentation and legal verification for secure transactions.', icon: <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg> },
];

const trustPoints = [
  "RERA registered agent",
  "Comprehensive due diligence reports",
  "Transparent fee structure with no hidden costs",
  "Verified property documents",
  "Long-term post-sale support"
];

export default function RealEstatePage() {
  return (
    <main className="min-h-screen">
      <Navbar />
      
      {/* 1. Hero */}
      <ServiceHero
        label="Real Estate"
        title="Premium Properties for Lasting Value"
        description="Whether you're buying your dream home or making a strategic investment, we offer curated property solutions with expert guidance at every step."
        primaryCTA={{ text: 'Explore Properties', href: '#contact' }}
        secondaryCTA={{ text: 'Investment Advisory', href: '#overview' }}
      />

      {/* 2. Overview */}
      <section id="overview" className="section bg-white">
        <div className="container mx-auto px-6 lg:px-8">
          <AnimatedSection>
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-3xl font-bold text-[#0A0A0A]">Your Partner in Property</h2>
              <p className="mt-6 text-[#5F6B6B] text-lg leading-relaxed">
                We understand that real estate is more than just a transaction; it's a significant life decision and investment. Our approach combines in-depth market knowledge with a personalized touch, ensuring you find the perfect match for your lifestyle and financial goals.
              </p>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* 3. Process */}
      <ProcessSection
        title="Your Journey to Ownership"
        description="A seamless experience from consultation to keys in hand."
        steps={processSteps}
      />

      {/* 4. Benefits */}
      <BenefitsGrid
        label="Why Elevate Real Estate"
        title="Your Trusted Property Partner"
        description="We combine market expertise with personalized service to deliver exceptional real estate experiences."
        benefits={benefits}
      />

      {/* 5. Trust */}
      <TrustSection
        title="Security & Transparency"
        description="We prioritize the security of your investment with rigorous checks and complete transparency in every deal."
        points={trustPoints}
      />

      {/* 6. CTA */}
      <CTA />
      
      <Footer />
    </main>
  );
}
