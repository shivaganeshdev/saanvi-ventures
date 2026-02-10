

import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import ServiceHero from '@/components/service-templates/ServiceHero';
import ProcessSection from '@/components/service-templates/ProcessSection';
import BenefitsGrid from '@/components/service-templates/BenefitsGrid';
import TrustSection from '@/components/service-templates/TrustSection';
import CTA from '@/components/sections/CTA';
import AnimatedSection from '@/components/ui/AnimatedSection';

export const metadata = {
  title: 'DSA Services | Elevate',
  description: 'Direct Selling Agent solutions connecting financial products with customers efficiently and professionally.',
};

const processSteps = [
  { number: '01', title: 'Partner Onboarding', description: 'Comprehensive training and certification for all DSA partners on products and compliance.' },
  { number: '02', title: 'Lead Generation', description: 'Multi-channel lead generation strategies to identify qualified prospects.' },
  { number: '03', title: 'Product Matching', description: 'Expert consultation to match customers with the right financial products.' },
  { number: '04', title: 'Application Support', description: 'End-to-end application assistance ensuring smooth processing and approval.' },
];

const benefits = [
  { title: 'Wide Product Range', description: 'Access to loans, insurance, and investment products from leading financial institutions.', icon: <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" /></svg> },
  { title: 'Expert Guidance', description: 'Trained professionals who understand customer needs and product features.', icon: <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" /></svg> },
  { title: 'Fast Processing', description: 'Streamlined application processes for quick approvals and disbursements.', icon: <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg> },
];

const trustPoints = [
  "Certified partners with top financial institutions",
  "Transparent commission structures",
  "Strict adherence to KYC and AML guidelines",
  "Regular audits and quality checks",
  "Dedicated support for partner success"
];

export default function DSAPage() {
  return (
    <main className="min-h-screen">
      <Navbar />
      
      {/* 1. Hero */}
      <ServiceHero
        label="DSA Services"
        title="Connecting Customers with Financial Solutions"
        description="As a certified Direct Selling Agent, we bridge the gap between financial institutions and customers, offering expert guidance on loans, insurance, and investment products."
        primaryCTA={{ text: 'Apply Now', href: '#contact' }}
        secondaryCTA={{ text: 'View Products', href: '#overview' }}
      />

      {/* 2. Overview */}
      <section id="overview" className="section bg-white">
        <div className="container mx-auto px-6 lg:px-8">
          <AnimatedSection>
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-3xl font-bold text-[#0A0A0A]">Bridging the Financial Gap</h2>
              <p className="mt-6 text-[#5F6B6B] text-lg leading-relaxed">
                We empower financial institutions to reach their customers effectively while helping individuals and businesses access the products they need. Our robust network of trained agents ensures that every interaction is professional, informed, and results-oriented.
              </p>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* 3. Process */}
      <ProcessSection
        title="how It Works"
        description="A streamlined process from consultation to approval."
        steps={processSteps}
      />

      {/* 4. Benefits */}
      <BenefitsGrid
        label="Why Work With Us"
        title="Your Financial Partner"
        description="We simplify access to financial products with expert guidance and transparent processes."
        benefits={benefits}
      />

      {/* 5. Trust */}
      <TrustSection
        title="Reliability You Can Count On"
        description="We uphold the highest standards of integrity in all our financial dealings, ensuring trust between institutions and customers."
        points={trustPoints}
      />

      {/* 6. CTA */}
      <CTA />
      
      <Footer />
    </main>
  );
}
