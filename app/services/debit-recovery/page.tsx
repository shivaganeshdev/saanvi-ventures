

import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import ServiceHero from '@/components/service-templates/ServiceHero';
import ProcessSection from '@/components/service-templates/ProcessSection';
import BenefitsGrid from '@/components/service-templates/BenefitsGrid';
import TrustSection from '@/components/service-templates/TrustSection';
import CTA from '@/components/sections/CTA';
import AnimatedSection from '@/components/ui/AnimatedSection';

export const metadata = {
  title: 'Debt Recovery Services | Elevate',
  description: 'Professional, compliant debt collection services built on transparency, ethical practices, and respect.',
};

const processSteps = [
  { number: '01', title: 'Assessment', description: 'We review your portfolio and develop a tailored recovery strategy aligned with compliance requirements.' },
  { number: '02', title: 'Communication', description: 'Professional, respectful outreach to debtors using multi-channel contact methods.' },
  { number: '03', title: 'Resolution', description: 'Negotiate fair payment arrangements while maintaining positive customer relationships.' },
  { number: '04', title: 'Reporting', description: 'Transparent reporting and analytics on recovery progress and outcomes.' },
];

const benefits = [
  { title: 'Full Compliance', description: 'All practices adhere to regulatory requirements and industry standards.', icon: <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg> },
  { title: 'Ethical Approach', description: 'We treat every debtor with dignity and respect throughout the process.', icon: <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /></svg> },
  { title: 'Higher Recovery Rates', description: 'Our professional approach consistently delivers above-average recovery outcomes.', icon: <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" /></svg> },
];

const trustPoints = [
  "100% Regulatory Compliance (FDCPA, etc.)",
  "Dedicated Case Managers for every account",
  "Real-time portal for transparent tracking",
  "No recovery, no fee structure available",
  "Data security and privacy guaranteed"
];

export default function DebtRecoveryPage() {
  return (
    <main className="min-h-screen">
      <Navbar />
      
      {/* 1. Hero Section */}
      <ServiceHero
        label="Debt Recovery"
        title="Professional Collections Built on Trust"
        description="We recover outstanding debts while preserving your customer relationships through ethical, compliant, and transparent practices."
        primaryCTA={{ text: 'Get Started', href: '#contact' }}
        secondaryCTA={{ text: 'Learn More', href: '#overview' }}
      />

      {/* 2. Service Overview */}
      <section id="overview" className="section bg-white">
        <div className="container mx-auto px-6 lg:px-8">
          <AnimatedSection>
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-3xl font-bold text-[#0A0A0A]">Restoring Financial Health</h2>
              <p className="mt-6 text-[#5F6B6B] text-lg leading-relaxed">
                Our Debt Recovery service is designed for businesses that value their reputation as much as their revenue. We move beyond aggressive tactics to employ data-driven strategies and respectful communication, ensuring you get paid without burning bridges. Ideal for banks, NBFCs, and corporate entities.
              </p>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* 3. Process */}
      <ProcessSection
        title="Our Recovery Process"
        description="A systematic approach designed to maximize recovery while maintaining compliance and respect."
        steps={processSteps}
      />

      {/* 4. Key Benefits */}
      <BenefitsGrid
        label="Why Choose Us"
        title="Benefits of Our Approach"
        description="Our professional debt recovery services deliver results while protecting your brand reputation."
        benefits={benefits}
      />

      {/* 5. Trust Section */}
      <TrustSection 
        description="Trust is the currency of our business. We operate with complete transparency, ensuring you are never in the dark about the status of your accounts."
        points={trustPoints}
      />

      {/* 6. CTA Section */}
      <CTA />
      
      <Footer />
    </main>
  );
}
