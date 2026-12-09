'use client';

import { forwardRef, ButtonHTMLAttributes } from 'react';
import { cn } from '@/utils/helpers';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'yellow' | 'red' | 'blue' | 'green' | 'orange' | 'pink' | 'purple' | 'outline';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  loading?: boolean;
  iconLeft?: React.ReactNode;
  iconRight?: React.ReactNode;
  fullWidth?: boolean;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', loading, iconLeft, iconRight, fullWidth, disabled, children, ...props }, ref) => {
    const variantClasses = {
      primary: 'btn-nb-primary',
      yellow: 'btn-nb-yellow',
      red: 'btn-nb-red',
      blue: 'btn-nb-blue',
      green: 'btn-nb-green',
      orange: 'btn-nb-orange',
      pink: 'btn-nb-pink',
      purple: 'btn-nb-purple',
      outline: 'btn-nb-outline',
    };

    const sizeClasses = {
      sm: 'btn-nb-sm',
      md: '',
      lg: 'btn-nb-lg',
      xl: 'btn-nb-xl',
    };

    return (
      <button
        ref={ref}
        className={cn('btn-nb', variantClasses[variant], sizeClasses[size], fullWidth && 'btn-nb-full', className)}
        disabled={disabled || loading}
        {...props}
      >
        {loading && (
          <svg className="animate-spin h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
          </svg>
        )}
        {!loading && iconLeft && <span className="flex-shrink-0">{iconLeft}</span>}
        <span>{children}</span>
        {!loading && iconRight && <span className="flex-shrink-0">{iconRight}</span>}
      </button>
    );
  }
);

Button.displayName = 'Button';