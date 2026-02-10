'use client';

import { ReactNode } from 'react';
import { motion } from 'framer-motion';
import AnimatedSection from '@/components/ui/AnimatedSection';
import Button, { ArrowIcon } from '@/components/ui/Button';

interface ServiceHeroProps {
  label: string;
  title: string;
  description: string;
  primaryCTA?: { text: string; href: string };
  secondaryCTA?: { text: string; href: string };
  visual?: ReactNode;
  className?: string;
}

export default function ServiceHero({
  label,
  title,
  description,
  primaryCTA,
  secondaryCTA,
  visual,
  className = '',
}: ServiceHeroProps) {
  return (
    <section className={`relative min-h-[70vh] bg-gradient-to-b from-[#0B2F2F] to-[#0E3B3B] overflow-hidden -mt-20 pt-20 ${className}`}>
      {/* Subtle pattern */}
      <div className="absolute inset-0 opacity-[0.02]">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="service-grid" width="60" height="60" patternUnits="userSpaceOnUse">
              <path d="M 60 0 L 0 0 0 60" fill="none" stroke="white" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#service-grid)" />
        </svg>
      </div>

      <div className="container mx-auto px-6 lg:px-8 py-16 lg:py-24">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center min-h-[50vh]">
          {/* Content */}
          <div className="space-y-6">
            <AnimatedSection delay={0.1}>
              <div className="section-label text-[#00E59B]">
                {label}
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.2}>
              <h1 className="text-[clamp(2.5rem,5vw,4rem)] font-bold text-white leading-[1.1] tracking-tight">
                {title}
              </h1>
            </AnimatedSection>

            <AnimatedSection delay={0.3}>
              <p className="text-white/60 text-lg lg:text-xl max-w-lg leading-relaxed">
                {description}
              </p>
            </AnimatedSection>

            {(primaryCTA || secondaryCTA) && (
              <AnimatedSection delay={0.4}>
                <div className="flex flex-wrap gap-4 pt-4">
                  {primaryCTA && (
                    <Button href={primaryCTA.href} variant="primary" size="lg" icon={<ArrowIcon />} className="group">
                      {primaryCTA.text}
                    </Button>
                  )}
                  {secondaryCTA && (
                    <Button href={secondaryCTA.href} variant="outline-light" size="lg">
                      {secondaryCTA.text}
                    </Button>
                  )}
                </div>
              </AnimatedSection>
            )}
          </div>

          {/* Visual */}
          {visual && (
            <AnimatedSection delay={0.3} direction="left" className="hidden lg:block">
              {visual}
            </AnimatedSection>
          )}
        </div>
      </div>
    </section>
  );
}
