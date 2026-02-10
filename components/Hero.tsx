'use client';

import { motion } from 'framer-motion';
import AnimatedSection from './AnimatedSection';

export default function Hero() {
  return (
    <section className="relative min-h-screen bg-gradient-to-br from-[#0A2E2E] via-[#0D3D3D] to-[#0A2E2E] overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 right-20 w-96 h-96 rounded-full bg-[#00E5A0] blur-3xl" />
        <div className="absolute bottom-20 left-20 w-64 h-64 rounded-full bg-[#00E5A0] blur-3xl" />
      </div>

      <div className="container mx-auto px-6 lg:px-8 pt-32 pb-20">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center min-h-[calc(100vh-8rem)]">
          {/* Left Content */}
          <div className="space-y-8">
            <AnimatedSection delay={0.1}>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10">
                <span className="w-2 h-2 bg-[#00E5A0] rounded-full animate-pulse" />
                <span className="text-white/70 text-sm">Innovate, Prosper, Own</span>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.2}>
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-[1.05] tracking-tight">
                Financial
                <br />
                Freedom
                <br />
                <span className="text-[#00E5A0]">Awaits</span>
              </h1>
            </AnimatedSection>

            <AnimatedSection delay={0.3}>
              <p className="text-white/60 text-lg max-w-md leading-relaxed">
                Empowering your financial future with intelligent solutions and expert guidance for sustainable growth.
              </p>
            </AnimatedSection>

            <AnimatedSection delay={0.4}>
              <div className="flex flex-wrap gap-4">
                <a
                  href="#services"
                  className="px-8 py-4 bg-[#00E5A0] text-[#0A2E2E] rounded-full font-semibold hover:bg-[#00CC8E] transition-all duration-200 hover:scale-[1.02] hover:shadow-[0_4px_20px_rgba(0,229,160,0.3)]"
                >
                  Explore Services
                </a>
                <a
                  href="#about"
                  className="px-8 py-4 border border-white/20 text-white rounded-full font-medium hover:bg-white/5 transition-all duration-200"
                >
                  Learn More
                </a>
              </div>
            </AnimatedSection>

            {/* Stats */}
            <AnimatedSection delay={0.5}>
              <div className="pt-8 border-t border-white/10">
                <div className="flex gap-12">
                  <div>
                    <div className="text-4xl font-bold text-[#00E5A0]">1500+</div>
                    <div className="text-white/50 text-sm mt-1">Happy Clients</div>
                  </div>
                  <div>
                    <div className="text-4xl font-bold text-white">98%</div>
                    <div className="text-white/50 text-sm mt-1">Success Rate</div>
                  </div>
                  <div>
                    <div className="text-4xl font-bold text-white">$50M+</div>
                    <div className="text-white/50 text-sm mt-1">Managed Assets</div>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </div>

          {/* Right Content - Asymmetric Cards */}
          <div className="relative lg:pl-12">
            <AnimatedSection delay={0.3}>
              <div className="relative">
                {/* Main Image Card */}
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.2 }}
                  className="relative z-10 rounded-2xl overflow-hidden shadow-2xl"
                >
                  <div className="aspect-[4/5] bg-gradient-to-br from-gray-200 to-gray-300 relative">
                    {/* Placeholder for professional image */}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0A2E2E]/40 to-transparent" />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <svg className="w-24 h-24 text-white/30" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
                      </svg>
                    </div>
                  </div>
                </motion.div>

                {/* Floating Subscription Card */}
                <motion.div
                  initial={{ opacity: 0, x: 40 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 0.5 }}
                  whileHover={{ scale: 1.02 }}
                  className="absolute -right-4 lg:-right-8 top-1/4 w-48 bg-white rounded-2xl p-5 shadow-xl z-20"
                >
                  <div className="text-center">
                    <h4 className="text-[#0A2E2E] font-bold text-lg mb-2">Choose</h4>
                    <h4 className="text-[#0A2E2E] font-bold text-lg">subscription</h4>
                    <div className="mt-4 flex justify-center gap-1 text-[#0A2E2E]/20 text-3xl font-light">
                      <span>$</span>
                      <span>€</span>
                      <span>¥</span>
                    </div>
                    <p className="mt-4 text-xs text-gray-500">All-in-one Plan</p>
                    <div className="mt-3 w-10 h-10 mx-auto rounded-full bg-[#E8E4F0] flex items-center justify-center">
                      <svg className="w-5 h-5 text-[#6B5B95]" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M12.586 4.586a2 2 0 112.828 2.828l-3 3a2 2 0 01-2.828 0 1 1 0 00-1.414 1.414 4 4 0 005.656 0l3-3a4 4 0 00-5.656-5.656l-1.5 1.5a1 1 0 101.414 1.414l1.5-1.5zm-5 5a2 2 0 012.828 0 1 1 0 101.414-1.414 4 4 0 00-5.656 0l-3 3a4 4 0 105.656 5.656l1.5-1.5a1 1 0 10-1.414-1.414l-1.5 1.5a2 2 0 11-2.828-2.828l3-3z" />
                      </svg>
                    </div>
                  </div>
                </motion.div>

                {/* Stats Card */}
                <motion.div
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.6 }}
                  className="absolute -bottom-6 -left-4 lg:-left-8 flex items-end gap-2 z-20"
                >
                  <div className="bg-[#00E5A0] rounded-xl px-6 py-4 shadow-lg">
                    <span className="text-3xl font-bold text-[#0A2E2E]">1500+</span>
                  </div>
                  <div className="w-0 h-0 border-l-[20px] border-l-transparent border-r-[20px] border-r-transparent border-b-[30px] border-b-[#0A2E2E]" />
                </motion.div>
              </div>
            </AnimatedSection>

            {/* Unlocking Potential Text */}
            <AnimatedSection delay={0.7}>
              <div className="mt-16 lg:mt-20">
                <h3 className="text-2xl lg:text-3xl font-bold text-white leading-tight">
                  Unlocking
                  <br />
                  Your Potential.
                </h3>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
          className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center"
        >
          <svg className="w-5 h-5 text-white/50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </motion.div>
      </motion.div>
    </section>
  );
}
