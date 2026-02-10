import { ReactNode } from 'react';

interface SectionHeaderProps {
  label?: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  dark?: boolean;
  className?: string;
  children?: ReactNode;
}

export default function SectionHeader({
  label,
  title,
  description,
  align = 'left',
  dark = false,
  className = '',
  children,
}: SectionHeaderProps) {
  const alignClasses = align === 'center' ? 'text-center mx-auto' : '';
  const maxWidthClasses = align === 'center' ? 'max-w-2xl' : 'max-w-xl';

  return (
    <div className={`${maxWidthClasses} ${alignClasses} ${className}`}>
      {label && (
        <div className={`section-label ${dark ? 'text-[#00E59B]' : ''}`}>
          {label}
        </div>
      )}
      
      <h2
        className={`text-3xl md:text-4xl lg:text-5xl font-bold leading-tight ${
          dark ? 'text-white' : 'text-[#0A0A0A]'
        }`}
      >
        {title}
      </h2>
      
      {description && (
        <p
          className={`mt-5 text-lg leading-relaxed ${
            dark ? 'text-white/70' : 'text-[#5F6B6B]'
          }`}
        >
          {description}
        </p>
      )}
      
      {children && <div className="mt-6">{children}</div>}
    </div>
  );
}
