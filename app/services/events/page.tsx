

import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import ServiceHero from '@/components/service-templates/ServiceHero';
import ProcessSection from '@/components/service-templates/ProcessSection';
import BenefitsGrid from '@/components/service-templates/BenefitsGrid';
import TrustSection from '@/components/service-templates/TrustSection';
import CTA from '@/components/sections/CTA';
import AnimatedSection from '@/components/ui/AnimatedSection';

export const metadata = {
  title: 'Event Management | Elevate',
  description: 'Corporate and private event management with attention to every detail.',
};

const processSteps = [
  { number: '01', title: 'Vision & Planning', description: 'We understand your event goals and create a comprehensive execution plan.' },
  { number: '02', title: 'Venue & Vendors', description: 'Selection of perfect venues and coordination with trusted vendors.' },
  { number: '03', title: 'Design & Setup', description: 'Creative design, décor, and meticulous event setup.' },
  { number: '04', title: 'Execution', description: 'Seamless event management ensuring everything runs flawlessly.' },
];

const benefits = [
  { title: 'Corporate Events', description: 'Conferences, seminars, product launches, and corporate celebrations.', icon: <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" /></svg> },
  { title: 'Private Celebrations', description: 'Weddings, birthdays, anniversaries, and milestone celebrations.', icon: <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 15.546c-.523 0-1.046.151-1.5.454a2.704 2.704 0 01-3 0 2.704 2.704 0 00-3 0 2.704 2.704 0 01-3 0 2.704 2.704 0 00-3 0 2.704 2.704 0 01-3 0 2.701 2.701 0 00-1.5-.454M9 6v2m3-2v2m3-2v2M9 3h.01M12 3h.01M15 3h.01M21 21v-7a2 2 0 00-2-2H5a2 2 0 00-2 2v7h18zm-3-9v-2a2 2 0 00-2-2H8a2 2 0 00-2 2v2h12z" /></svg> },
  { title: 'Venue Sourcing', description: 'Access to exclusive venues matching your event requirements.', icon: <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg> },
];

const trustPoints = [
  "Experienced event planners with a proven track record",
  "Strong relationships with vetted premium vendors",
  "Transparent budgeting and billing process",
  "On-site coordination until the very last guest leaves",
  "Contingency planning for seamless execution"
];

export default function EventsPage() {
  return (
    <main className="min-h-screen">
      <Navbar />
      
      {/* 1. Hero */}
      <ServiceHero
        label="Events"
        title="Creating Memorable Experiences"
        description="From intimate gatherings to grand corporate events, we bring your vision to life with meticulous planning and flawless execution."
        primaryCTA={{ text: 'Plan Your Event', href: '#contact' }}
        secondaryCTA={{ text: 'View Services', href: '#overview' }}
      />

      {/* 2. Overview */}
      <section id="overview" className="section bg-white">
        <div className="container mx-auto px-6 lg:px-8">
          <AnimatedSection>
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-3xl font-bold text-[#0A0A0A]">Unforgettable Moments, Flawlessly Executed</h2>
              <p className="mt-6 text-[#5F6B6B] text-lg leading-relaxed">
                We believe every event tells a story. Whether it's a corporate milestone or a personal celebration, our precise planning and creative flair ensure that your event leaves a lasting impression. We handle the details, so you can enjoy the moment.
              </p>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* 3. Process */}
      <ProcessSection
        title="Event Planning Process"
        description="A systematic approach to creating unforgettable experiences."
        steps={processSteps}
      />

      {/* 4. Benefits */}
      <BenefitsGrid
        label="Event Services"
        title="Complete Event Solutions"
        description="Everything you need for a successful event, managed under one roof."
        benefits={benefits}
      />

      {/* 5. Trust */}
      <TrustSection
        title="Dedicated to Perfection"
        description="Your peace of mind is our priority. We work tirelessly behind the scenes to ensure every detail aligns with your vision and standards."
        points={trustPoints}
      />

      {/* 6. CTA */}
      <CTA />
      
      <Footer />
    </main>
  );
}
