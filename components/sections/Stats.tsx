'use client';

import { useRef, useEffect, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import AnimatedSection from '@/components/ui/AnimatedSection';

interface StatItemProps {
  value: string;
  suffix?: string;
  label: string;
  delay?: number;
}

function StatItem({ value, suffix = '', label, delay = 0 }: StatItemProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const [displayValue, setDisplayValue] = useState(0);
  const numericValue = parseInt(value.replace(/[^0-9]/g, ''));

  useEffect(() => {
    if (isInView) {
      const duration = 2000;
      const steps = 60;
      const stepDuration = duration / steps;
      const increment = numericValue / steps;
      
      let current = 0;
      const timer = setInterval(() => {
        current += increment;
        if (current >= numericValue) {
          setDisplayValue(numericValue);
          clearInterval(timer);
        } else {
          setDisplayValue(Math.floor(current));
        }
      }, stepDuration);

      return () => clearInterval(timer);
    }
  }, [isInView, numericValue]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay }}
      className="text-center"
    >
      <div className="text-5xl lg:text-6xl font-bold text-[#0B2F2F]">
        {displayValue}
        <span className="text-[#00E59B]">{suffix}</span>
      </div>
      <div className="mt-2 text-[#5F6B6B] text-sm">{label}</div>
    </motion.div>
  );
}

export default function Stats() {
  return (
    <section className="py-16 lg:py-20 bg-white border-y border-black/5">
      <div className="container mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          <StatItem value="15" suffix="+" label="Years Experience" delay={0} />
          <StatItem value="500" suffix="+" label="Clients Served" delay={0.1} />
          <StatItem value="98" suffix="%" label="Client Retention" delay={0.2} />
          <StatItem value="6" suffix="" label="Service Verticals" delay={0.3} />
        </div>
      </div>
    </section>
  );
}
