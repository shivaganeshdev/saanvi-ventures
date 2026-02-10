'use client';

import React from 'react';
import { motion } from 'framer-motion';

export const IconCard = ({
  icon,
  title,
  description,
  href,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
  href?: string;
}) => {
  return (
    <div className="relative group p-8 rounded-3xl bg-white border border-black/5 overflow-hidden transition-all duration-300 hover:shadow-2xl hover:-translate-y-1">
      {/* Moving gradient border effect on hover */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#00E59B]/10 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
      </div>

      <div className="relative z-10 flex flex-col h-full">
        <div className="w-14 h-14 rounded-2xl bg-[#F7F9F8] flex items-center justify-center text-[#0B2F2F] group-hover:bg-[#0B2F2F] group-hover:text-[#00E59B] transition-all duration-300 shadow-sm">
          {icon}
        </div>
        
        <h3 className="mt-6 text-xl font-bold text-[#0A0A0A] group-hover:text-[#0B2F2F] transition-colors">{title}</h3>
        <p className="mt-3 text-[#5F6B6B] text-sm leading-relaxed flex-grow">{description}</p>
        
        {href && (
          <div className="mt-6 flex items-center gap-2 text-[#0B2F2F] font-semibold text-sm opacity-60 group-hover:opacity-100 transition-all">
            <span>Explore</span>
            <svg className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </div>
        )}
      </div>
    </div>
  );
};
