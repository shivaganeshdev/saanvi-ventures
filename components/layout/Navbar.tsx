'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import Button from '@/components/ui/Button';
import MagneticWrapper from '@/components/ui/premium/MagneticWrapper';
import ShinyButton from '@/components/ui/premium/ShinyButton';

// Enhanced services data with icons for the Mega Menu
const services = [
  { 
    name: 'Debt Recovery', 
    href: '/services/debit-recovery', 
    description: 'Ethical & Compliant',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    )
  },
  { 
    name: 'DSA Services', 
    href: '/services/dsa', 
    description: 'Connecting Capital',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" />
      </svg>
    )
  },
  { 
    name: 'Real Estate', 
    href: '/services/real-estate', 
    description: 'Premium Properties',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
      </svg>
    )
  },
  { 
    name: 'Events', 
    href: '/services/events', 
    description: 'Flawless Execution',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
      </svg>
    )
  },
  { 
    name: 'Tours', 
    href: '/services/tours', 
    description: 'Curated Journeys',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    )
  },
  { 
    name: 'Farm Stays', 
    href: '/services/farm-stays', 
    description: 'Authentic Retreats',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
      </svg>
    )
  },
];

const navLinks = [
  { name: 'Home', href: '/' },
  { name: 'Services', href: '/services', hasDropdown: true },
  { name: 'About', href: '/about' },
  { name: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, []);

  return (
    <>
      <div className="fixed top-0 left-0 right-0 z-50 flex justify-center pt-6 pointer-events-none">
        <motion.nav
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className={`pointer-events-auto transition-all duration-500 ease-[cubic-bezier(0.4,0,0.2,1)] ${
            isScrolled
              ? 'w-[90%] md:w-[640px] bg-black/40 backdrop-blur-xl border border-white/10 rounded-full shadow-2xl shadow-black/10' // Slick Translucent style
              : 'w-full bg-transparent'
          }`}
        >
          <div className={`px-6 lg:px-8 transition-all duration-500 ${isScrolled ? 'h-14' : 'h-24'}`}>
            <div className="flex items-center justify-between h-full">
              {/* Logo */}
              <MagneticWrapper>
                <Link href="/" className="flex items-center gap-2.5 group">
                  <div className={`w-9 h-9 rounded-lg flex items-center justify-center transition-all duration-300 ${isScrolled ? 'bg-[#00E59B]' : 'bg-[#00E59B]'}`}>
                    <svg className="w-5 h-5 text-[#0B2F2F]" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  </div>
                  {!isScrolled && (
                    <span className="text-xl font-bold text-white tracking-tight">Elevate</span>
                  )}
                </Link>
              </MagneticWrapper>

              {/* Desktop Navigation */}
              <div className="hidden lg:flex items-center gap-1">
                {navLinks.map((link) => (
                  <div
                    key={link.name}
                    className="relative"
                    onMouseEnter={() => link.hasDropdown && setIsServicesOpen(true)}
                    onMouseLeave={() => link.hasDropdown && setIsServicesOpen(false)}
                  >
                    <MagneticWrapper className="block">
                      <Link
                        href={link.href}
                        className={`px-4 py-2 text-sm font-medium transition-colors duration-200 flex items-center gap-1 ${
                          isScrolled ? 'text-white/80 hover:text-white' : 'text-white/80 hover:text-white'
                        }`}
                      >
                        {link.name}
                        {link.hasDropdown && (
                          <svg
                            className={`w-3.5 h-3.5 transition-transform duration-200 ${isServicesOpen ? 'rotate-180' : ''}`}
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                          </svg>
                        )}
                      </Link>
                    </MagneticWrapper>

                    {/* Services Mega Menu Dropdown */}
                    {link.hasDropdown && (
                      <AnimatePresence>
                        {isServicesOpen && (
                          <motion.div
                            initial={{ opacity: 0, y: 10, scale: 0.98 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: 10, scale: 0.98 }}
                            transition={{ duration: 0.2 }}
                            className="absolute top-full left-1/2 -translate-x-1/2 pt-6"
                          >
                            <div className="w-[500px] bg-[#0B2F2F]/90 backdrop-blur-2xl rounded-3xl shadow-2xl border border-white/10 p-2 overflow-hidden">
                              <div className="grid grid-cols-2 gap-1">
                                {services.map((service, idx) => (
                                  <Link
                                    key={service.name}
                                    href={service.href}
                                    className="flex items-start gap-3 p-3 rounded-xl hover:bg-white/5 transition-all group"
                                  >
                                    <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center text-[#00E59B] group-hover:bg-[#00E59B] group-hover:text-[#0B2F2F] transition-colors mt-0.5">
                                      {service.icon}
                                    </div>
                                    <div>
                                      <span className="block text-sm font-bold text-white group-hover:text-[#00E59B] transition-colors">
                                        {service.name}
                                      </span>
                                      <span className="block text-xs text-white/50 mt-0.5">
                                        {service.description}
                                      </span>
                                    </div>
                                  </Link>
                                ))}
                              </div>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    )}
                  </div>
                ))}
              </div>

              {/* CTA Buttons */}
              <div className="hidden lg:flex items-center gap-3">
                <ShinyButton href="#contact" className={isScrolled ? "!h-10 !px-5 text-sm" : ""}>
                  Get Started
                </ShinyButton>
              </div>

              {/* Mobile Menu Toggle */}
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="lg:hidden w-10 h-10 flex items-center justify-center text-white"
                aria-label="Toggle menu"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  {isMobileMenuOpen ? (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  ) : (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                  )}
                </svg>
              </button>
            </div>
          </div>
        </motion.nav>
      </div>

      {/* Mobile Menu (unchanged structure) */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed top-24 left-0 right-0 z-40 bg-[#0B2F2F] border-t border-white/10 lg:hidden shadow-2xl"
          >
              <div className="container mx-auto px-6 py-6">
                {navLinks.map((link) => (
                  <div key={link.name}>
                    <Link
                      href={link.href}
                      onClick={() => !link.hasDropdown && setIsMobileMenuOpen(false)}
                      className="block py-3 text-white/90 hover:text-white text-lg font-medium border-b border-white/5"
                    >
                      {link.name}
                    </Link>
                    {link.hasDropdown && (
                      <div className="pl-4 py-2 space-y-1">
                        {services.map((service) => (
                          <Link
                            key={service.name}
                            href={service.href}
                            onClick={() => setIsMobileMenuOpen(false)}
                            className="block py-2 text-white/60 hover:text-white text-sm"
                          >
                            {service.name}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
                <div className="mt-6">
                  <Button href="#contact" variant="primary" className="w-full">
                    Get Started
                  </Button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

      {/* Spacer for fixed navbar */}
      <div className="h-20" />
    </>
  );
}
