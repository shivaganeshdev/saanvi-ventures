'use client';

import { motion } from 'framer-motion';
import AnimatedSection from '@/components/ui/AnimatedSection';
import GsapTextReveal from '@/components/ui/gsap/GsapTextReveal';
import Hero3DScene from '@/components/ui/3d/Hero3DScene';
import Button, { ArrowIcon } from '@/components/ui/Button';
import MagneticWrapper from '@/components/ui/premium/MagneticWrapper';
import ShinyButton from '@/components/ui/premium/ShinyButton';

export default function Hero() {
  return (
    <section className="relative min-h-[90vh] bg-[#0B2F2F] overflow-hidden -mt-20 pt-20">
      {/* Three.js Background Scene (Particles) */}
      <Hero3DScene />
      
      {/* Noise Overlay for texture */}
      <div className="absolute inset-0 opacity-[0.05] pointer-events-none mix-blend-overlay">
        <svg className="w-full h-full">
          <filter id="heroNoise">
            <feTurbulence type="fractalNoise" baseFrequency="0.6" numOctaves="3" stitchTiles="stitch"/>
          </filter>
          <rect width="100%" height="100%" filter="url(#heroNoise)" />
        </svg>
      </div>

      <div className="container mx-auto px-6 lg:px-8 py-16 lg:py-24 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center min-h-[70vh]">
          {/* Left Content */}
            <div className="space-y-8">
            <AnimatedSection delay={0.1}>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-sm">
                <span className="w-2 h-2 bg-[#00E59B] rounded-full animate-pulse" />
                <span className="text-white/80 text-sm font-medium tracking-wide">Multi-Service Excellence</span>
              </div>
            </AnimatedSection>

            <div className="relative z-10">
              <h1 className="text-[clamp(3.5rem,6vw,5.5rem)] font-bold text-white leading-[1.05] tracking-tight">
                <GsapTextReveal className="block" delay={0.2} stagger={0.03}>Building Trust</GsapTextReveal>
                <GsapTextReveal className="block text-white/90" delay={0.4} stagger={0.03}>Through</GsapTextReveal>
                <span className="text-[#00E59B]">
                  <GsapTextReveal className="block" delay={0.6} stagger={0.04}>Excellence</GsapTextReveal>
                </span>
              </h1>
            </div>

            <AnimatedSection delay={0.8}>
              <p className="text-white/70 text-lg lg:text-xl max-w-lg leading-relaxed font-light">
                A diversified services company delivering exceptional value across debt recovery, real estate, events, and more.
              </p>
            </AnimatedSection>

            <AnimatedSection delay={1.0}>
              <div className="flex flex-wrap gap-4">
                <MagneticWrapper>
                  <ShinyButton
                    href="/services"
                    className="!h-14 !px-8 text-lg"
                  >
                    Explore Services
                  </ShinyButton>
                </MagneticWrapper>
                
                <MagneticWrapper>
                  <Button href="/about" variant="outline-light" size="lg" className="h-14 px-8 border-white/20 hover:bg-white/10">
                    Learn More
                  </Button>
                </MagneticWrapper>
              </div>
            </AnimatedSection>

            {/* Stats Row */}
            <AnimatedSection delay={1.2}>
              <div className="pt-10 border-t border-white/10 grid grid-cols-3 gap-6">
                <div>
                  <div className="text-3xl lg:text-4xl font-bold text-[#00E59B]">15+</div>
                  <div className="text-white/40 text-sm mt-1">Years Experience</div>
                </div>
                <div>
                  <div className="text-3xl lg:text-4xl font-bold text-white">6</div>
                  <div className="text-white/40 text-sm mt-1">Service Verticals</div>
                </div>
                <div>
                  <div className="text-3xl lg:text-4xl font-bold text-white">98%</div>
                  <div className="text-white/40 text-sm mt-1">Client Retention</div>
                </div>
              </div>
            </AnimatedSection>
          </div>

          {/* Right Content - Visual Elements */}
          <div className="relative hidden lg:block">
            <AnimatedSection delay={0.5} direction="left">
              <div className="relative perspective-1000">
                {/* Main visual card with 3D tilt potential */}
                <motion.div
                  initial={{ rotateY: 15, rotateX: 5, opacity: 0 }}
                  animate={{ rotateY: -5, rotateX: 0, opacity: 1 }}
                  transition={{ duration: 1.5, ease: "easeOut" }}
                  className="relative aspect-[4/5] rounded-[2rem] overflow-hidden bg-gradient-to-br from-[#0E3B3B]/80 to-[#0B2F2F]/80 border border-white/10 backdrop-blur-md shadow-2xl"
                >
                  {/* Abstract pattern */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-64 h-64 rounded-full border border-[#00E59B]/10 animate-[spin_10s_linear_infinite]" />
                    <div className="absolute w-48 h-48 rounded-full border border-[#00E59B]/20 animate-[spin_15s_linear_infinite_reverse]" />
                    <div className="absolute w-32 h-32 rounded-full bg-[#00E59B]/5 blur-2xl" />
                  </div>
                  
                  {/* Grid pattern */}
                  <div className="absolute inset-0 opacity-10 mix-blend-overlay">
                    <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
                      <defs>
                        <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                          <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="1" />
                        </pattern>
                      </defs>
                      <rect width="100%" height="100%" fill="url(#grid)" />
                    </svg>
                  </div>
                </motion.div>

                {/* Floating card - Services count */}
                <motion.div
                  initial={{ opacity: 0, x: 50, y: -20 }}
                  animate={{ opacity: 1, x: 0, y: 0 }}
                  transition={{ duration: 1, delay: 1 }}
                  className="absolute -right-8 top-1/4"
                >
                  <MagneticWrapper strength={0.2}>
                    <div className="w-48 bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-6 shadow-2xl">
                      <div className="text-center">
                        <div className="text-4xl font-bold text-white">6</div>
                        <div className="text-white/60 text-xs uppercase tracking-wider mt-1">Core Services</div>
                        <div className="mt-4 grid grid-cols-3 gap-2">
                          {[...Array(6)].map((_, i) => (
                            <div key={i} className="h-1 rounded-full bg-[#00E59B]/40" />
                          ))}
                        </div>
                      </div>
                    </div>
                  </MagneticWrapper>
                </motion.div>

                {/* Floating card - Trust badge */}
                <motion.div
                  initial={{ opacity: 0, x: -50, y: 20 }}
                  animate={{ opacity: 1, x: 0, y: 0 }}
                  transition={{ duration: 1, delay: 1.2 }}
                  className="absolute -left-8 bottom-32"
                >
                  <MagneticWrapper strength={0.2}>
                    <div className="bg-[#00E59B] rounded-2xl px-6 py-4 shadow-xl shadow-[#00E59B]/20">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-full bg-[#0B2F2F] text-[#00E59B] flex items-center justify-center font-bold">
                          ✓
                        </div>
                        <div>
                          <div className="text-[#0B2F2F] font-bold text-lg">Trusted</div>
                          <div className="text-[#0B2F2F]/80 text-xs font-medium">by 500+ clients</div>
                        </div>
                      </div>
                    </div>
                  </MagneticWrapper>
                </motion.div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
      >
        <div className="w-[1px] h-24 bg-gradient-to-b from-transparent via-white/20 to-transparent">
          <motion.div 
            animate={{ y: [0, 96, 0] }}
            transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
            className="w-full h-1/3 bg-gradient-to-b from-transparent via-[#00E59B] to-transparent"
          />
        </div>
      </motion.div>
    </section>
  );
}
