'use client';

import AnimatedSection from '@/components/ui/AnimatedSection';
import SectionHeader from '@/components/ui/SectionHeader';

interface TrustSectionProps {
  title?: string;
  description: string;
  points: string[];
}

export default function TrustSection({
  title = "Building Trust Through Transparency",
  description,
  points
}: TrustSectionProps) {
  return (
    <section className="section bg-white">
      <div className="container mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <AnimatedSection>
            <SectionHeader
              label="Trust & Commitment"
              title={title}
              align="left"
            />
            <p className="mt-6 text-[#5F6B6B] text-lg leading-relaxed">{description}</p>
          </AnimatedSection>
          
          <AnimatedSection delay={0.2} direction="right">
            <div className="bg-[#F7F9F8] p-10 rounded-3xl border border-black/5">
              <ul className="space-y-6">
                {points.map((point, index) => (
                  <li key={index} className="flex items-start gap-4">
                    <div className="w-6 h-6 rounded-full bg-[#00E59B]/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <svg className="w-3.5 h-3.5 text-[#0B2F2F]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <span className="text-[#0A0A0A] font-medium">{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
