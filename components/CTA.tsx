'use client';

import { motion } from 'framer-motion';
import AnimatedSection from './AnimatedSection';

export default function CTA() {
  return (
    <section id="contact" className="py-24 lg:py-32 bg-[#0A2E2E] relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-64 h-64 rounded-full bg-[#00E5A0]/5 blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 rounded-full bg-[#00E5A0]/5 blur-3xl" />
      </div>

      <div className="container mx-auto px-6 lg:px-8 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <AnimatedSection>
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#00E5A0]/10 border border-[#00E5A0]/20 text-[#00E5A0] text-sm font-medium">
              <span className="w-2 h-2 bg-[#00E5A0] rounded-full" />
              Ready to Get Started?
            </span>
          </AnimatedSection>

          <AnimatedSection delay={0.1}>
            <h2 className="mt-8 text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight">
              Take the First Step Towards{' '}
              <span className="text-[#00E5A0]">Financial Freedom</span>
            </h2>
          </AnimatedSection>

          <AnimatedSection delay={0.2}>
            <p className="mt-6 text-white/60 text-lg lg:text-xl max-w-2xl mx-auto leading-relaxed">
              Schedule a free consultation with our experts and discover how we can help you achieve your financial goals.
            </p>
          </AnimatedSection>

          <AnimatedSection delay={0.3}>
            <div className="mt-12 flex flex-col sm:flex-row gap-4 justify-center">
              <motion.a
                href="#"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="px-8 py-4 bg-[#00E5A0] text-[#0A2E2E] rounded-full font-semibold text-lg hover:bg-[#00CC8E] transition-all duration-200 hover:shadow-[0_4px_30px_rgba(0,229,160,0.4)]"
              >
                Book Free Consultation
              </motion.a>
              <motion.a
                href="#"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="px-8 py-4 border border-white/20 text-white rounded-full font-semibold text-lg hover:bg-white/5 transition-all duration-200"
              >
                Contact Us
              </motion.a>
            </div>
          </AnimatedSection>

          {/* Trust Indicators */}
          <AnimatedSection delay={0.4}>
            <div className="mt-16 pt-12 border-t border-white/10">
              <p className="text-white/40 text-sm mb-6">Trusted by leading companies</p>
              <div className="flex flex-wrap justify-center gap-8 lg:gap-16 opacity-50">
                {['Forbes', 'Bloomberg', 'Reuters', 'CNBC', 'WSJ'].map((brand) => (
                  <span key={brand} className="text-white text-xl font-semibold tracking-wide">
                    {brand}
                  </span>
                ))}
              </div>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
