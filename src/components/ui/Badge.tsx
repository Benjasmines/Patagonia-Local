'use client';

import { HTMLAttributes, forwardRef } from 'react';
import { cn } from '@/utils/helpers';

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: 'primary' | 'accent' | 'amber' | 'success' | 'featured' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  dot?: boolean;
}

export const Badge = forwardRef<HTMLSpanElement, BadgeProps>(
  ({ className, variant = 'primary', size = 'md', dot, children, ...props }, ref) => {
    const baseClasses = 'inline-flex items-center gap-1.5 font-medium rounded-full transition-colors';
    
    const variantClasses = {
      primary: 'bg-primary-default/10 text-primary-default',
      accent: 'bg-accent-turquoise/10 text-accent-turquoise',
      amber: 'bg-accent-amber/10 text-accent-amber',
      success: 'bg-green-100 text-green-700',
      featured: 'bg-accent-amber text-primary-dark font-semibold',
      outline: 'border border-surface-border text-text-muted hover:bg-surface-muted',
    };

    const sizeClasses = {
      sm: 'px-2 py-0.5 text-xs',
      md: 'px-2.5 py-0.5 text-xs',
      lg: 'px-3 py-1 text-sm',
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