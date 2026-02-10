'use client';

import { ReactNode } from 'react';
import AnimatedSection, { StaggerContainer, StaggerItem } from '@/components/ui/AnimatedSection';
import SectionHeader from '@/components/ui/SectionHeader';

interface Benefit {
  title: string;
  description: string;
  icon?: ReactNode;
}

interface BenefitsGridProps {
  label?: string;
  title: string;
  description?: string;
  benefits: Benefit[];
  columns?: 2 | 3;
}

export default function BenefitsGrid({
  label = 'Benefits',
  title,
  description,
  benefits,
  columns = 3,
}: BenefitsGridProps) {
  const gridCols = columns === 2 ? 'lg:grid-cols-2' : 'lg:grid-cols-3';

  return (
    <section className="section bg-white">
      <div className="container mx-auto px-6 lg:px-8">
        <AnimatedSection>
          <SectionHeader
            label={label}
            title={title}
            description={description}
            align="center"
          />
        </AnimatedSection>

        <StaggerContainer className={`grid md:grid-cols-2 ${gridCols} gap-6 lg:gap-8 mt-14`}>
          {benefits.map((benefit) => (
            <StaggerItem key={benefit.title}>
              <div className="group p-7 rounded-xl bg-[#F7F9F8] hover:bg-white hover:shadow-lg hover:shadow-black/5 transition-all duration-300 h-full">
                {benefit.icon && (
                  <div className="w-12 h-12 rounded-lg bg-[rgba(0,229,155,0.08)] flex items-center justify-center text-[#0B2F2F] group-hover:bg-[#00E59B] transition-colors duration-300">
                    {benefit.icon}
                  </div>
                )}
                <h4 className="mt-5 font-bold text-lg text-[#0A0A0A]">{benefit.title}</h4>
                <p className="mt-2 text-[#5F6B6B] text-sm leading-relaxed">{benefit.description}</p>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
