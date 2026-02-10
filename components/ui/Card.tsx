'use client';

import { motion } from 'framer-motion';
import { ReactNode } from 'react';

interface CardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
  flat?: boolean;
  padding?: 'sm' | 'md' | 'lg';
  href?: string;
  onClick?: () => void;
}

const paddingClasses = {
  sm: 'p-5',
  md: 'p-7',
  lg: 'p-9',
};

export default function Card({
  children,
  className = '',
  hover = true,
  flat = false,
  padding = 'md',
  href,
  onClick,
}: CardProps) {
  const baseClasses = `
    bg-white rounded-xl border border-transparent
    transition-all duration-300 ease-[cubic-bezier(0.4,0,0.2,1)]
    ${paddingClasses[padding]}
    ${flat ? 'shadow-none bg-[#F7F9F8]' : 'shadow-[0_2px_8px_rgba(0,0,0,0.04)]'}
    ${hover ? 'cursor-pointer' : ''}
    ${className}
  `;

  const hoverAnimation = hover
    ? {
        rest: {
          y: 0,
          boxShadow: flat ? '0 0 0 rgba(0, 0, 0, 0)' : '0 2px 8px rgba(0, 0, 0, 0.04)',
          borderColor: 'transparent',
        },
        hover: {
          y: -4,
          boxShadow: '0 8px 30px rgba(0, 0, 0, 0.08)',
          borderColor: 'rgba(0, 229, 155, 0.2)',
        },
      }
    : {};

  const content = (
    <motion.div
      className={baseClasses}
      variants={hoverAnimation}
      initial="rest"
      whileHover={hover ? 'hover' : undefined}
      onClick={onClick}
    >
      {children}
    </motion.div>
  );

  if (href) {
    return (
      <a href={href} className="block">
        {content}
      </a>
    );
  }

  return content;
}

// Card with icon header
interface ServiceCardProps {
  icon: ReactNode;
  title: string;
  description: string;
  href?: string;
  className?: string;
}

export function ServiceCard({ icon, title, description, href, className = '' }: ServiceCardProps) {
  return (
    <Card href={href} className={`group ${className}`}>
      <div className="flex flex-col h-full">
        {/* Icon */}
        <div className="w-12 h-12 rounded-lg bg-[rgba(0,229,155,0.08)] flex items-center justify-center text-[#0B2F2F] group-hover:bg-[#00E59B] transition-all duration-300">
          {icon}
        </div>

        {/* Content */}
        <h3 className="mt-5 text-lg font-bold text-[#0A0A0A]">{title}</h3>
        <p className="mt-2 text-[#5F6B6B] text-sm leading-relaxed flex-grow">{description}</p>

        {/* Learn More Link */}
        <div className="mt-5 flex items-center gap-2 text-[#0B2F2F] font-medium text-sm">
          <span className="group-hover:text-[#00E59B] transition-colors">Learn more</span>
          <svg
            className="w-4 h-4 transform group-hover:translate-x-1 transition-transform"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </div>
      </div>
    </Card>
  );
}

// Stats Card
interface StatsCardProps {
  value: string;
  label: string;
  className?: string;
}

export function StatsCard({ value, label, className = '' }: StatsCardProps) {
  return (
    <div className={`text-center ${className}`}>
      <div className="text-4xl lg:text-5xl font-bold text-[#00E59B]">{value}</div>
      <div className="mt-2 text-[#5F6B6B] text-sm">{label}</div>
    </div>
  );
}
