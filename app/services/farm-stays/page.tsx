

import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import ServiceHero from '@/components/service-templates/ServiceHero';
import ProcessSection from '@/components/service-templates/ProcessSection';
import BenefitsGrid from '@/components/service-templates/BenefitsGrid';
import TrustSection from '@/components/service-templates/TrustSection';
import CTA from '@/components/sections/CTA';
import AnimatedSection from '@/components/ui/AnimatedSection';

export const metadata = {
  title: 'Farm Stays | Elevate',
  description: 'Peaceful rural retreats offering authentic farm experiences and relaxation.',
};

const processSteps = [
  { number: '01', title: 'Choose Your Retreat', description: 'Browse our collection of curated farm stays and find your perfect escape.' },
  { number: '02', title: 'Customize Experience', description: 'Add activities, meals, and special experiences to your stay.' },
  { number: '03', title: 'Easy Booking', description: 'Simple reservation process with flexible dates and group sizes.' },
  { number: '04', title: 'Arrive & Unwind', description: 'Disconnect from the city and reconnect with nature.' },
];

const benefits = [
  { title: 'Authentic Experiences', description: 'Genuine farm life activities including milking, harvesting, and animal care.', icon: <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" /></svg> },
  { title: 'Organic Living', description: 'Farm-fresh organic meals prepared with locally grown produce.', icon: <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4" /></svg> },
  { title: 'Peaceful Settings', description: 'Serene countryside locations away from urban noise and stress.', icon: <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" /></svg> },
];

const trustPoints = [
  "Personally vetted farm locations",
  "High standards of hygiene and safety",
  "Sustainable and eco-friendly practices",
  "Direct support for local farmers",
  "Transparent booking and cancellation policies"
];

export default function FarmStaysPage() {
  return (
    <main className="min-h-screen">
      <Navbar />
      
      {/* 1. Hero */}
      <ServiceHero
        label="Farm Stays"
        title="Escape to Nature's Embrace"
        description="Leave the city behind and immerse yourself in the tranquility of rural life. Our curated farm stays offer authentic experiences, organic living, and peaceful rejuvenation."
        primaryCTA={{ text: 'Book Your Stay', href: '#contact' }}
        secondaryCTA={{ text: 'View Farms', href: '#overview' }}
      />

      {/* 2. Overview */}
      <section id="overview" className="section bg-white">
        <div className="container mx-auto px-6 lg:px-8">
          <AnimatedSection>
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-3xl font-bold text-[#0A0A0A]">Reconnect with Authenticity</h2>
              <p className="mt-6 text-[#5F6B6B] text-lg leading-relaxed">
                In a fast-paced world, we offer a pause. Our farm stays are curated to provide a genuine connection to nature and a slower pace of life. Enjoy fresh air, organic food, and the simple joys of the countryside, all within reach of modern comforts.
              </p>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* 3. Process */}
      <ProcessSection
        title="Your Farm Stay Experience"
        description="Simple steps to your rural retreat."
        steps={processSteps}
      />

      {/* 4. Benefits */}
      <BenefitsGrid
        label="Farm Stay Features"
        title="What Awaits You"
        description="Experience the best of country living with comfort and authenticity."
        benefits={benefits}
      />

      {/* 5. Trust */}
      <TrustSection
        title="Sustainable & Safe"
        description="We partner with farms that prioritize sustainability and guest safety, ensuring a guilt-free and comfortable retreat for you and your family."
        points={trustPoints}
      />

      {/* 6. CTA */}
      <CTA />
      
      <Footer />
    </main>
  );
}
