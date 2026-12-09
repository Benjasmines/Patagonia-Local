'use client';

import { HTMLAttributes, forwardRef } from 'react';
import { cn } from '@/utils/helpers';

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: 'yellow' | 'red' | 'blue' | 'green' | 'orange' | 'pink' | 'purple' | 'black' | 'white';
  size?: 'sm' | 'md' | 'lg';
  dot?: boolean;
}

export const Badge = forwardRef<HTMLSpanElement, BadgeProps>(
  ({ className, variant = 'yellow', size = 'md', dot, children, ...props }, ref) => {
    const baseClasses = 'badge-nb';
    
    const variantClasses = {
      yellow: 'badge-nb-yellow',
      red: 'badge-nb-red',
      blue: 'badge-nb-blue',
      green: 'badge-nb-green',
      orange: 'badge-nb-orange',
      pink: 'badge-nb-pink',
      purple: 'badge-nb-purple',
      black: 'badge-nb-black',
      white: 'badge-nb-white',
    };

    const sizeClasses = {
      sm: 'px-2 py-0.5 text-[10px]',
      md: 'px-3 py-1 text-xs',
      lg: 'px-4 py-1.5 text-sm',
    };

    return (
      <span
        ref={ref}
        className={cn(baseClasses, variantClasses[variant], sizeClasses[size], className)}
        {...props}
      >
        {dot && <span className="w-1.5 h-1.5 rounded-full bg-current opacity-50" aria-hidden="true" />}
        {children}
      </span>
    );
  }
);

Badge.displayName = 'Badge';