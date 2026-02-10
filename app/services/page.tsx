

import Link from 'next/link';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import AnimatedSection, { StaggerContainer, StaggerItem } from '@/components/ui/AnimatedSection';
import SectionHeader from '@/components/ui/SectionHeader';
import SpotlightCard from '@/components/ui/SpotlightCard';
import CTA from '@/components/sections/CTA';

export const metadata = {
  title: 'Our Services | Elevate',
  description: 'Explore our comprehensive range of services across debt recovery, DSA, real estate, events, tours, and farm stays.',
};

const services = [
  {
    title: 'Debt Recovery',
    tagline: 'Ethical & Compliant',
    description: 'Professional debt collection services built on transparency, strict compliance, and preserving customer relationships.',
    href: '/services/debit-recovery',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
  },
  {
    title: 'DSA Services',
    tagline: 'Connecting Capital',
    description: 'Direct selling agent solutions connecting financial products with customers efficiently through a robust partner network.',
    href: '/services/dsa',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" />
      </svg>
    ),
  },
  {
    title: 'Real Estate',
    tagline: 'Premium Properties',
    description: 'End-to-end premium property services for residential, commercial, and investment opportunities with expert advisory.',
    href: '/services/real-estate',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
      </svg>
    ),
  },
  {
    title: 'Events',
    tagline: 'Flawless Execution',
    description: 'Corporate and private event management with meticulous attention to detail, from venue sourcing to final execution.',
    href: '/services/events',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
      </svg>
    ),
  },
  {
    title: 'Tours',
    tagline: 'Curated Journeys',
    description: 'Bespoke travel experiences designed for comfort and discovery, creating lasting memories beyond the ordinary path.',
    href: '/services/tours',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
  {
    title: 'Farm Stays',
    tagline: 'Authentic Retreats',
    description: 'Peaceful rural retreats offering authentic organic experiences and a chance to disconnect in serene natural settings.',
    href: '/services/farm-stays',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
      </svg>
    ),
  },
  
];

export default function ServicesPage() {
  return (
    <main className="min-h-screen">
      <Navbar />
      
      {/* 1. Services Header */}
      <section className="relative bg-gradient-to-b from-[#0B2F2F] to-[#0E3B3B] -mt-20 pt-20">
        <div className="container mx-auto px-6 lg:px-8 py-20 lg:py-28">
          <AnimatedSection>
            <div className="max-w-4xl">
              <div className="inline-flex items-center gap-2 px-4 py-2 mb-6 rounded-full bg-white/5 border border-white/10 backdrop-blur-sm">
                <span className="w-2 h-2 bg-[#00E59B] rounded-full animate-pulse" />
                <span className="text-white/80 text-sm font-medium tracking-wide">Our Expertise</span>
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-7xl font-bold text-white leading-tight">
                Solutions That <span className="text-[#00E59B]">Deliver.</span>
              </h1>
              <p className="mt-8 text-white/60 text-xl max-w-2xl font-light leading-relaxed">
                From financial recovery to lifestyle experiences, our diversified portfolio is unified by a single standard of excellence and integrity.
              </p>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* 2. Services Grid */}
      <section className="section bg-[#F7F9F8]">
        <div className="container mx-auto px-6 lg:px-8">
          <StaggerContainer className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {services.map((service) => (
              <StaggerItem key={service.title}>
                 <Link href={service.href} className="block h-full group">
                  <SpotlightCard className="h-full p-8 bg-white border-transparent hover:border-[#00E59B]/20">
                    <div className="flex flex-col h-full">
                      <div className="flex justify-between items-start">
                         <div className="w-12 h-12 rounded-lg bg-[rgba(0,229,155,0.08)] flex items-center justify-center text-[#0B2F2F] group-hover:bg-[#00E59B] transition-all duration-300">
                          {service.icon}
                        </div>
                        <span className="text-xs font-semibold uppercase tracking-wider text-[#00E59B]/80 bg-[#00E59B]/10 px-2 py-1 rounded">
                          {service.tagline}
                        </span>
                      </div>

                      <h3 className="mt-6 text-2xl font-bold text-[#0A0A0A]">{service.title}</h3>
                      <p className="mt-3 text-[#5F6B6B] leading-relaxed flex-grow">{service.description}</p>

                      <div className="mt-8 flex items-center gap-2 text-[#0B2F2F] font-bold text-sm tracking-wide">
                        <span className="group-hover:text-[#00E59B] transition-colors">EXPLORE SERVICE</span>
                        <svg
                          className="w-4 h-4 transform group-hover:translate-x-1 transition-transform"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                        </svg>
                      </div>
                    </div>
                  </SpotlightCard>
                </Link>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      <CTA />
      <Footer />
    </main>
  );
}
