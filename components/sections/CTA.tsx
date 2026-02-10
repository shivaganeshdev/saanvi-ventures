'use client';

import AnimatedSection from '@/components/ui/AnimatedSection';
import SectionHeader from '@/components/ui/SectionHeader';
import Button, { ArrowIcon } from '@/components/ui/Button';

export default function CTA() {
  return (
    <section id="contact" className="section section-dark relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/3 w-[400px] h-[400px] rounded-full bg-[#00E59B]/5 blur-3xl" />
        <div className="absolute bottom-0 right-1/3 w-[500px] h-[500px] rounded-full bg-[#00E59B]/5 blur-3xl" />
      </div>

      <div className="container mx-auto px-6 lg:px-8 relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          <AnimatedSection>
            <div className="section-label justify-center">
              <span className="w-2 h-2 bg-[#00E59B] rounded-full" />
              Ready to Get Started?
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.1}>
            <h2 className="mt-4 text-4xl md:text-5xl lg:text-[3.5rem] font-bold text-white leading-tight">
              Let&apos;s Build Something
              <br />
              <span className="text-[#00E59B]">Exceptional Together</span>
            </h2>
          </AnimatedSection>

          <AnimatedSection delay={0.2}>
            <p className="mt-6 text-white/60 text-lg lg:text-xl max-w-xl mx-auto leading-relaxed">
              Schedule a consultation to discover how our services can address your unique needs and goals.
            </p>
          </AnimatedSection>

          <AnimatedSection delay={0.3}>
            <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
              <Button href="#" variant="primary" size="lg" icon={<ArrowIcon />} className="group">
                Book a Consultation
              </Button>
              <Button href="#" variant="outline-light" size="lg">
                Contact Us
              </Button>
            </div>
          </AnimatedSection>

          {/* Trust indicators */}
          <AnimatedSection delay={0.4}>
            <div className="mt-16 pt-10 border-t border-white/10">
              <p className="text-white/30 text-sm mb-6">Trusted by leading organizations</p>
              <div className="flex flex-wrap justify-center gap-8 lg:gap-14">
                {['Forbes', 'Bloomberg', 'Reuters', 'CNBC', 'WSJ'].map((brand) => (
                  <span key={brand} className="text-white/20 text-lg font-semibold tracking-wide hover:text-white/40 transition-colors">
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
