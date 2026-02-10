'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';

interface ShinyButtonProps {
  children: React.ReactNode;
  href?: string;
  className?: string;
  onClick?: () => void;
}

export default function ShinyButton({ children, href, className = '', onClick }: ShinyButtonProps) {
  const Component = href ? Link : motion.button;
  const props = href ? { href } : { onClick };

  return (
    // @ts-ignore
    <Component
      {...props}
      className={`group relative inline-flex h-12 items-center justify-center overflow-hidden rounded-full bg-[#0B2F2F] px-8 font-medium text-white transition-all duration-300 hover:w-[calc(100%+6px)] hover:bg-[#0E3B3B] ${className}`}
    >
      <div className="absolute inset-0 flex h-full w-full justify-center [transform:skew(-12deg)_translateX(-100%)] group-hover:duration-1000 group-hover:[transform:skew(-12deg)_translateX(100%)]">
        <div className="relative h-full w-8 bg-white/20" />
      </div>
      <span className="relative flex items-center gap-2">{children}</span>
    </Component>
  );
}
