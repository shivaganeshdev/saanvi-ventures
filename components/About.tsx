'use client';

import { motion } from 'framer-motion';
import AnimatedSection from './AnimatedSection';

const values = [
  {
    number: '01',
    title: 'Client-First Approach',
    description: 'Your goals are our priority. We listen, understand, and deliver solutions that matter.',
  },
  {
    number: '02',
    title: 'Transparent Process',
    description: 'No hidden fees, no surprises. Complete clarity in every transaction and recommendation.',
  },
  {
    number: '03',
    title: 'Expert Team',
    description: 'Seasoned professionals with decades of combined experience in financial markets.',
  },
];

export default function About() {
  return (
    <section id="about" className="py-24 lg:py-32 bg-white">
      <div className="container mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Left - Image/Visual */}
          <AnimatedSection>
            <div className="relative">
              <motion.div
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.3 }}
                className="relative aspect-[4/3] rounded-3xl overflow-hidden bg-gradient-to-br from-[#0A2E2E] to-[#0D3D3D]"
              >
                {/* Pattern overlay */}
                <div className="absolute inset-0 opacity-10">
                  <div className="absolute top-10 right-10 w-32 h-32 rounded-full border border-[#00E5A0]" />
                  <div className="absolute bottom-10 left-10 w-24 h-24 rounded-full border border-[#00E5A0]" />
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 rounded-full border border-[#00E5A0]" />
                </div>
                
                {/* Content */}
                <div className="relative z-10 flex flex-col items-center justify-center h-full p-8 text-center">
                  <span className="text-[#00E5A0] text-7xl lg:text-8xl font-bold">15+</span>
                  <span className="mt-4 text-white/80 text-lg">Years of Excellence</span>
                </div>
              </motion.div>

              {/* Floating badge */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                viewport={{ once: true }}
                className="absolute -bottom-6 -right-6 lg:-right-12 bg-[#00E5A0] rounded-2xl p-6 shadow-xl"
              >
                <div className="text-[#0A2E2E]">
                  <div className="text-3xl font-bold">4.9</div>
                  <div className="flex gap-0.5 mt-1">
                    {[...Array(5)].map((_, i) => (
                      <svg key={i} className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                  <div className="text-sm mt-1 font-medium">Client Rating</div>
                </div>
              </motion.div>
            </div>
          </AnimatedSection>

          {/* Right - Content */}
          <div>
            <AnimatedSection>
              <span className="text-[#00E5A0] text-sm font-semibold tracking-wide uppercase">
                About Us
              </span>
              <h2 className="mt-4 text-4xl lg:text-5xl font-bold text-[#0A2E2E] leading-tight">
                Building Trust Through Excellence
              </h2>
              <p className="mt-6 text-gray-600 text-lg leading-relaxed">
                Since 2010, we've been helping individuals and businesses achieve their financial goals with personalized strategies and unwavering commitment to excellence.
              </p>
            </AnimatedSection>

            {/* Values List */}
            <div className="mt-12 space-y-8">
              {values.map((value, index) => (
                <AnimatedSection key={value.number} delay={index * 0.15}>
                  <motion.div
                    whileHover={{ x: 8 }}
                    transition={{ duration: 0.2 }}
                    className="flex gap-6 group cursor-pointer"
                  >
                    <span className="text-4xl font-bold text-[#0A2E2E]/10 group-hover:text-[#00E5A0] transition-colors">
                      {value.number}
                    </span>
                    <div>
                      <h3 className="text-xl font-bold text-[#0A2E2E]">
                        {value.title}
                      </h3>
                      <p className="mt-2 text-gray-500">
                        {value.description}
                      </p>
                    </div>
                  </motion.div>
                </AnimatedSection>
              ))}
            </div>

            {/* CTA */}
            <AnimatedSection delay={0.4}>
              <div className="mt-12">
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 px-8 py-4 bg-[#0A2E2E] text-white rounded-full font-semibold hover:bg-[#0D3D3D] transition-all duration-200 hover:scale-[1.02] hover:shadow-lg"
                >
                  Meet Our Team
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </a>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </div>
    </section>
  );
}
