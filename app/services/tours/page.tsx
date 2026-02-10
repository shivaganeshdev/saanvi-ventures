

import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import ServiceHero from '@/components/service-templates/ServiceHero';
import ProcessSection from '@/components/service-templates/ProcessSection';
import BenefitsGrid from '@/components/service-templates/BenefitsGrid';
import TrustSection from '@/components/service-templates/TrustSection';
import CTA from '@/components/sections/CTA';
import AnimatedSection from '@/components/ui/AnimatedSection';

export const metadata = {
  title: 'Tours & Travel | Elevate',
  description: 'Curated travel experiences designed for comfort, discovery, and lasting memories.',
};

const processSteps = [
  { number: '01', title: 'Discover', description: 'Share your travel dreams, preferences, and budget with our travel experts.' },
  { number: '02', title: 'Design', description: 'We craft a personalized itinerary tailored to your unique interests.' },
  { number: '03', title: 'Book', description: 'Seamless booking of flights, hotels, and experiences with the best rates.' },
  { number: '04', title: 'Experience', description: 'Travel with confidence knowing every detail has been taken care of.' },
];

const benefits = [
  { title: 'Curated Experiences', description: 'Handpicked destinations and experiences beyond typical tourist trails.', icon: <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" /></svg> },
  { title: 'Group Tours', description: 'Well-organized group tours with like-minded travelers and expert guides.', icon: <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" /></svg> },
  { title: 'Private Journeys', description: 'Exclusive private tours customized entirely to your preferences.', icon: <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg> },
];

const trustPoints = [
  "24/7 dedicated travel support",
  "Partnered with top-rated hotels and airlines",
  "Clear cancellation and refund policies",
  "Experience-focused itineraries",
  "Safety and comfort as top priorities"
];

export default function ToursPage() {
  return (
    <main className="min-h-screen">
      <Navbar />
      
      {/* 1. Hero */}
      <ServiceHero
        label="Tours & Travel"
        title="Discover the World, Your Way"
        description="From serene getaways to adventurous explorations, we design travel experiences that create lasting memories and broaden horizons."
        primaryCTA={{ text: 'Plan Your Journey', href: '#contact' }}
        secondaryCTA={{ text: 'View Destinations', href: '#overview' }}
      />

      {/* 2. Overview */}
      <section id="overview" className="section bg-white">
        <div className="container mx-auto px-6 lg:px-8">
          <AnimatedSection>
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-3xl font-bold text-[#0A0A0A]">Journeys That Inspire</h2>
              <p className="mt-6 text-[#5F6B6B] text-lg leading-relaxed">
                Travel is about more than just a destination; it's about the experience. We specialize in curating journeys that go beyond the ordinary, offering you immersive experiences, authentic cultural connections, and the luxury of worry-free exploration.
              </p>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* 3. Process */}
      <ProcessSection
        title="Your Travel Journey"
        description="From dream to destination, we handle every detail."
        steps={processSteps}
      />

      {/* 4. Benefits */}
      <BenefitsGrid
        label="Travel Services"
        title="Why Travel With Us"
        description="Experience the world with confidence, comfort, and care."
        benefits={benefits}
      />

      {/* 5. Trust */}
      <TrustSection
        title="Travel with Confidence"
        description="We are committed to making your journey safe, comfortable, and memorable. Our support team is always just a call away."
        points={trustPoints}
      />

      {/* 6. CTA */}
      <CTA />
      
      <Footer />
    </main>
  );
}
