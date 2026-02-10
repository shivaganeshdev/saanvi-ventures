'use client';

import { motion } from 'framer-motion';
import AnimatedSection from './AnimatedSection';

const services = [
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    ),
    title: 'Investment Strategy',
    description: 'Customized investment portfolios designed to maximize your returns while managing risk effectively.',
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    title: 'Wealth Management',
    description: 'Comprehensive wealth management services to grow, protect, and transfer your assets.',
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
      </svg>
    ),
    title: 'Business Advisory',
    description: 'Strategic business advice to help you navigate complex financial decisions and growth opportunities.',
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
    title: 'Risk Assessment',
    description: 'Thorough risk analysis to protect your investments and ensure long-term financial security.',
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
      </svg>
    ),
    title: 'Personal Finance',
    description: 'Expert guidance on budgeting, saving, and planning for major life milestones.',
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
      </svg>
    ),
    title: 'Market Analysis',
    description: 'Data-driven market insights to help you make informed investment decisions.',
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24 lg:py-32 bg-[#FAFAFA]">
      <div className="container mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <AnimatedSection>
          <div className="max-w-2xl mb-16">
            <span className="text-[#00E5A0] text-sm font-semibold tracking-wide uppercase">
              Our Services
            </span>
            <h2 className="mt-4 text-4xl lg:text-5xl font-bold text-[#0A2E2E] leading-tight">
              Comprehensive Financial Solutions
            </h2>
            <p className="mt-6 text-gray-600 text-lg leading-relaxed">
              We offer a full spectrum of financial services tailored to your unique needs and goals.
            </p>
          </div>
        </AnimatedSection>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {services.map((service, index) => (
            <AnimatedSection key={service.title} delay={index * 0.1}>
              <motion.div
                whileHover={{ 
                  y: -4, 
                  scale: 1.01,
                  boxShadow: '0 8px 40px rgba(0, 0, 0, 0.1)'
                }}
                transition={{ duration: 0.2 }}
                className="group bg-white rounded-2xl p-8 shadow-[0_2px_8px_rgba(0,0,0,0.04)] cursor-pointer"
              >
                <div className="w-14 h-14 rounded-xl bg-[#0A2E2E]/5 flex items-center justify-center text-[#0A2E2E] group-hover:bg-[#00E5A0] group-hover:text-[#0A2E2E] transition-all duration-300">
                  {service.icon}
                </div>
                <h3 className="mt-6 text-xl font-bold text-[#0A2E2E]">
                  {service.title}
                </h3>
                <p className="mt-3 text-gray-500 leading-relaxed">
                  {service.description}
                </p>
                <div className="mt-6 flex items-center gap-2 text-[#0A2E2E] font-medium group-hover:text-[#00E5A0] transition-colors">
                  <span className="text-sm">Learn more</span>
                  <svg className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </div>
              </motion.div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
