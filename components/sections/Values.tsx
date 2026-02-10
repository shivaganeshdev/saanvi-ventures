'use client';

import { motion } from 'framer-motion';
import AnimatedSection from '@/components/ui/AnimatedSection';
import SectionHeader from '@/components/ui/SectionHeader';
import SpotlightCard from '@/components/ui/SpotlightCard';

const values = [
  {
    number: '01',
    title: 'Client-First Approach',
    description: 'Your success is our measure. We listen, understand, and deliver solutions tailored to your unique needs.',
  },
  {
    number: '02',
    title: 'Transparency & Trust',
    description: 'No hidden agendas. Complete clarity in every interaction, recommendation, and transaction.',
  },
  {
    number: '03',
    title: 'Excellence in Execution',
    description: 'Seasoned professionals with decades of experience delivering consistent, reliable results.',
  },
  {
    number: '04',
    title: 'Ethical Standards',
    description: 'We operate with the highest integrity, ensuring compliance and fair practices across all services.',
  },
];

export default function Values() {
  return (
    <section className="section bg-white">
      <div className="container mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-start">
          {/* Left Column - Visual */}
          <AnimatedSection>
            <div className="relative">
              <motion.div
                whileHover={{ scale: 1.01 }}
                transition={{ duration: 0.3 }}
                className="relative aspect-square rounded-3xl overflow-hidden bg-[#0B2F2F]"
              >
                {/* Pattern */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="relative">
                    <div className="w-40 h-40 rounded-full border-2 border-[#00E59B]/20 animate-[spin_20s_linear_infinite]" />
                    <div className="absolute inset-0 w-40 h-40 rounded-full border border-[#00E59B]/10 animate-[spin_15s_linear_infinite_reverse]" />
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 rounded-full bg-[#00E59B]/10 flex items-center justify-center">
                      <span className="text-[#00E59B] text-4xl font-bold">15</span>
                    </div>
                  </div>
                </div>

                {/* Years label */}
                <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-center">
                  <div className="text-white/60 text-sm">Years of</div>
                  <div className="text-white font-semibold">Excellence</div>
                </div>
              </motion.div>

              {/* Floating card */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
                className="absolute -bottom-6 -right-6 bg-[#00E59B] rounded-2xl p-5 shadow-xl"
              >
                <div className="flex items-center gap-3">
                  <div className="text-[#0B2F2F]">
                    <div className="text-3xl font-bold">4.9</div>
                    <div className="flex gap-0.5 mt-1">
                      {[...Array(5)].map((_, i) => (
                        <svg key={i} className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                      ))}
                    </div>
                    <div className="text-xs mt-1 font-medium">Client Rating</div>
                  </div>
                </div>
              </motion.div>
            </div>
          </AnimatedSection>

          {/* Right Column - Content */}
          <div>
            <AnimatedSection>
              <SectionHeader
                label="Our Values"
                title="Built on Principles That Matter"
                description="Every engagement is guided by core values that ensure we deliver not just results, but lasting partnerships."
              />
            </AnimatedSection>

            {/* Values List */}
            <div className="mt-10 space-y-4">
              {values.map((value, index) => (
                <AnimatedSection key={value.number} delay={index * 0.1}>
                  <SpotlightCard className="flex gap-5 p-6 border-transparent hover:border-[#00E59B]/20 bg-[#F7F9F8] hover:bg-white transition-all duration-500">
                    <span className="text-4xl font-bold text-black/5 group-hover:text-[#00E59B] transition-colors duration-300">
                      {value.number}
                    </span>
                    <div>
                      <h4 className="text-lg font-bold text-[#0A0A0A]">{value.title}</h4>
                      <p className="mt-1.5 text-[#5F6B6B] text-sm leading-relaxed">{value.description}</p>
                    </div>
                  </SpotlightCard>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
