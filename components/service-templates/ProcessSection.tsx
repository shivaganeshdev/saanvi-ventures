'use client';

import { ReactNode } from 'react';
import AnimatedSection, { StaggerContainer, StaggerItem } from '@/components/ui/AnimatedSection';
import SectionHeader from '@/components/ui/SectionHeader';

interface Step {
  number: string;
  title: string;
  description: string;
  icon?: ReactNode;
}

interface ProcessSectionProps {
  label?: string;
  title: string;
  description?: string;
  steps: Step[];
  dark?: boolean;
}

export default function ProcessSection({
  label = 'Our Process',
  title,
  description,
  steps,
  dark = false,
}: ProcessSectionProps) {
  return (
    <section className={`section ${dark ? 'section-dark' : 'bg-[#F7F9F8]'}`}>
      <div className="container mx-auto px-6 lg:px-8">
        <AnimatedSection>
          <SectionHeader
            label={label}
            title={title}
            description={description}
            align="center"
            dark={dark}
          />
        </AnimatedSection>

        <StaggerContainer className="mt-14">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {steps.map((step, index) => (
              <StaggerItem key={step.number}>
                <div className={`relative p-6 rounded-xl ${dark ? 'bg-white/5' : 'bg-white'} h-full`}>
                  {/* Connector line */}
                  {index < steps.length - 1 && (
                    <div className="hidden lg:block absolute top-12 left-full w-full h-[2px] bg-gradient-to-r from-[#00E59B]/20 to-transparent -z-10" />
                  )}
                  
                  {/* Step number */}
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-lg font-bold ${
                    dark 
                      ? 'bg-[#00E59B]/10 text-[#00E59B]' 
                      : 'bg-[#0B2F2F] text-white'
                  }`}>
                    {step.number}
                  </div>

                  <h4 className={`mt-5 font-bold text-lg ${dark ? 'text-white' : 'text-[#0A0A0A]'}`}>
                    {step.title}
                  </h4>
                  <p className={`mt-2 text-sm leading-relaxed ${dark ? 'text-white/60' : 'text-[#5F6B6B]'}`}>
                    {step.description}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </div>
        </StaggerContainer>
      </div>
    </section>
  );
}
