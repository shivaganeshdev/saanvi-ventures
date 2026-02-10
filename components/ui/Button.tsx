'use client';

import { motion } from 'framer-motion';
import { ReactNode, forwardRef } from 'react';
import { buttonHover } from '@/lib/animations';

type ButtonVariant = 'primary' | 'dark' | 'outline' | 'ghost' | 'outline-light';
type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonProps {
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  href?: string;
  disabled?: boolean;
  loading?: boolean;
  icon?: ReactNode;
  iconPosition?: 'left' | 'right';
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
}

const variantClasses: Record<ButtonVariant, string> = {
  primary: 'bg-[#00E59B] text-[#0B2F2F] font-semibold hover:bg-[#00CC8A]',
  dark: 'bg-[#0B2F2F] text-white hover:bg-[#0E3B3B]',
  outline: 'bg-transparent text-[#0A0A0A] border border-black/10 hover:bg-white hover:border-[#5F6B6B]',
  ghost: 'bg-transparent text-[#5F6B6B] hover:text-[#0A0A0A] hover:bg-[rgba(0,229,155,0.08)]',
  'outline-light': 'bg-transparent text-white border border-white/20 hover:bg-white/5 hover:border-white/40',
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'px-5 py-2.5 text-sm',
  md: 'px-7 py-3.5 text-[0.9375rem]',
  lg: 'px-9 py-4 text-base',
};

const Button = forwardRef<HTMLButtonElement | HTMLAnchorElement, ButtonProps>(
  (
    {
      children,
      variant = 'primary',
      size = 'md',
      className = '',
      href,
      disabled = false,
      loading = false,
      icon,
      iconPosition = 'right',
      onClick,
      type = 'button',
    },
    ref
  ) => {
    const baseClasses = `
      inline-flex items-center justify-center gap-2
      rounded-full font-medium
      transition-all duration-300 ease-[cubic-bezier(0.4,0,0.2,1)]
      focus:outline-none focus:ring-2 focus:ring-[#00E59B]/30 focus:ring-offset-2
      disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none
      relative overflow-hidden
    `;

    const classes = `${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${className}`;

    const content = (
      <>
        {loading && (
          <svg
            className="animate-spin -ml-1 mr-2 h-4 w-4"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            />
          </svg>
        )}
        {icon && iconPosition === 'left' && !loading && (
          <span className="flex-shrink-0">{icon}</span>
        )}
        <span>{children}</span>
        {icon && iconPosition === 'right' && !loading && (
          <span className="flex-shrink-0">{icon}</span>
        )}
      </>
    );

    if (href) {
      return (
        <motion.a
          ref={ref as React.Ref<HTMLAnchorElement>}
          href={href}
          className={classes}
          variants={buttonHover}
          initial="rest"
          whileHover={disabled ? undefined : "hover"}
          whileTap={disabled ? undefined : "tap"}
        >
          {content}
        </motion.a>
      );
    }

    return (
      <motion.button
        ref={ref as React.Ref<HTMLButtonElement>}
        type={type}
        className={classes}
        onClick={onClick}
        disabled={disabled || loading}
        variants={buttonHover}
        initial="rest"
        whileHover={disabled ? undefined : "hover"}
        whileTap={disabled ? undefined : "tap"}
      >
        {content}
      </motion.button>
    );
  }
);

Button.displayName = 'Button';

export default Button;

// Arrow icon for CTAs
export const ArrowIcon = () => (
  <svg
    className="w-4 h-4 transition-transform group-hover:translate-x-0.5"
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M17 8l4 4m0 0l-4 4m4-4H3"
    />
  </svg>
);
