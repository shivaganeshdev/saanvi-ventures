import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import AnimatedSection from '@/components/ui/AnimatedSection';
import SectionHeader from '@/components/ui/SectionHeader';
import CTA from '@/components/sections/CTA';
import Stats from '@/components/sections/Stats';

export const metadata = {
  title: 'About Us | Elevate',
  description: 'Learn about Elevate - a diversified services company building trust through excellence since 2010.',
};

const values = [
  { title: 'Integrity', description: 'We operate with honesty and transparency in every interaction.' },
  { title: 'Excellence', description: 'We strive for the highest standards in everything we do.' },
  { title: 'Client Focus', description: 'Your success is our primary measure of achievement.' },
  { title: 'Innovation', description: 'We continuously improve our processes and solutions.' },
];

const milestones = [
  { year: '2010', title: 'Founded', description: 'Started with a vision to deliver excellence across services.' },
  { year: '2014', title: 'Expansion', description: 'Expanded into real estate and financial services.' },
  { year: '2018', title: 'Diversification', description: 'Added events, tours, and farm stays to our portfolio.' },
  { year: '2023', title: 'Growth', description: 'Reached 500+ satisfied clients across all verticals.' },
];

export default function AboutPage() {
  return (
    <main className="min-h-screen">
      <Navbar />
      
      {/* Hero */}
      <section className="relative bg-gradient-to-b from-[#0B2F2F] to-[#0E3B3B] -mt-20 pt-20">
        <div className="container mx-auto px-6 lg:px-8 py-20 lg:py-28">
          <AnimatedSection>
            <div className="max-w-3xl mx-auto text-center">
              <div className="section-label text-[#00E59B] justify-center">About Elevate</div>
              <h1 className="mt-4 text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight">
                Building Trust Through Excellence
              </h1>
              <p className="mt-6 text-white/60 text-lg lg:text-xl">
                Since 2010, we&apos;ve been delivering exceptional services across multiple verticals, always with integrity and a client-first approach.
              </p>
            </div>
          </AnimatedSection>
        </div>
      </section>

      <Stats />

      {/* Our Story */}
      <section className="section bg-white">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <AnimatedSection>
              <div>
                <SectionHeader
                  label="Our Story"
                  title="From Vision to Reality"
                />
                <div className="mt-6 space-y-4 text-[#5F6B6B] leading-relaxed">
                  <p>
                    Elevate was founded with a simple belief: that businesses can deliver exceptional value while maintaining the highest ethical standards. What started as a small debt recovery operation has grown into a diversified services company.
                  </p>
                  <p>
                    Today, we serve over 500 clients across six service verticals. Our growth has been driven not by aggressive expansion, but by the trust we&apos;ve built with every client we serve.
                  </p>
                  <p>
                    Whether helping businesses recover outstanding debts ethically, connecting customers with the right financial products, facilitating property transactions, or creating memorable experiences through events and travel, we bring the same commitment to excellence.
                  </p>
                </div>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.2} direction="left">
              <div className="relative aspect-square rounded-3xl overflow-hidden bg-[#0B2F2F] flex items-center justify-center">
                <div className="text-center p-8">
                  <div className="text-7xl lg:text-8xl font-bold text-[#00E59B]">15</div>
                  <div className="mt-2 text-2xl font-semibold text-white">Years</div>
                  <div className="text-white/60">of Excellence</div>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section bg-[#F7F9F8]">
        <div className="container mx-auto px-6 lg:px-8">
          <AnimatedSection>
            <SectionHeader
              label="Our Values"
              title="What Guides Us"
              align="center"
            />
          </AnimatedSection>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mt-14">
            {values.map((value, index) => (
              <AnimatedSection key={value.title} delay={index * 0.1}>
                <div className="p-6 bg-white rounded-xl h-full">
                  <h4 className="text-lg font-bold text-[#0A0A0A]">{value.title}</h4>
                  <p className="mt-2 text-[#5F6B6B] text-sm">{value.description}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section id="team" className="section bg-white">
        <div className="container mx-auto px-6 lg:px-8">
          <AnimatedSection>
            <SectionHeader
              label="Our Journey"
              title="Milestones"
              align="center"
            />
          </AnimatedSection>

          <div className="mt-14 max-w-3xl mx-auto">
            {milestones.map((milestone, index) => (
              <AnimatedSection key={milestone.year} delay={index * 0.1}>
                <div className="flex gap-6 pb-8 last:pb-0">
                  <div className="flex flex-col items-center">
                    <div className="w-12 h-12 rounded-full bg-[#00E59B] flex items-center justify-center text-[#0B2F2F] font-bold text-sm">
                      {milestone.year}
                    </div>
                    {index < milestones.length - 1 && (
                      <div className="flex-1 w-px bg-black/10 mt-2" />
                    )}
                  </div>
                  <div className="flex-1 pb-8">
                    <h4 className="font-bold text-[#0A0A0A]">{milestone.title}</h4>
                    <p className="mt-1 text-[#5F6B6B] text-sm">{milestone.description}</p>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      <CTA />
      <Footer />
    </main>
  );
}
