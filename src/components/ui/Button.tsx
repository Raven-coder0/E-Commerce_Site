'use client';

import { forwardRef, type ButtonHTMLAttributes } from 'react';
import { cn } from '@/lib/utils';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'brand' | 'destructive';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  loading?: boolean;
  fullWidth?: boolean;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', loading, fullWidth, disabled, children, ...props }, ref) => {
    const baseStyles = 'inline-flex items-center justify-center gap-2 font-button transition-all duration-fast active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-purple focus-visible:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed';

    const variants = {
      primary: 'bg-neutral-900 text-neutral-0 hover:bg-neutral-800 shadow-border',
      secondary: 'bg-neutral-0 text-neutral-900 hover:bg-neutral-50 shadow-border',
      ghost: 'text-neutral-600 hover:bg-neutral-100 hover:text-neutral-900',
      brand: 'bg-brand-purple text-neutral-0 hover:bg-brand-purple-hover',
      destructive: 'bg-red-600 text-neutral-0 hover:bg-red-700 shadow-border',
    };

    const sizes = {
      sm: 'px-3 py-1.5 text-caption rounded-subtle',
      md: 'px-5 py-2.5 text-button rounded-standard',
      lg: 'px-6 py-3 text-button rounded-comfortable',
      xl: 'px-8 py-4 text-body-sm rounded-comfortable',
    };

    return (
      <button
        ref={ref}
        className={cn(baseStyles, variants[variant], sizes[size], fullWidth && 'w-full', className)}
        disabled={disabled || loading}
        {...props}
      >
        {loading && (
          <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" fill="none" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
          </svg>
        )}
        {children}
      </button>
    );
  }
);

Button.displayName = 'Button';