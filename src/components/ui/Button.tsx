'use client';

import { forwardRef, ButtonHTMLAttributes } from 'react';
import { cn } from '@/lib/utils';
import { Loader2 } from 'lucide-react';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'whatsapp';
  size?: 'sm' | 'md' | 'lg';
  loading?: boolean;
  icon?: React.ReactNode;
  iconPosition?: 'left' | 'right';
  magnetic?: boolean;
  fullWidth?: boolean;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = 'primary',
      size = 'md',
      loading = false,
      icon,
      iconPosition = 'left',
      magnetic = false,
      fullWidth = false,
      disabled,
      children,
      ...props
    },
    ref
  ) => {
    const baseStyles = cn(
      'inline-flex items-center justify-center gap-2 font-medium uppercase tracking-wider rounded-none',
      'transition-all duration-fast ease-out-expo',
      'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 focus-visible:ring-offset-background',
      'disabled:opacity-50 disabled:cursor-not-allowed',
      fullWidth && 'w-full'
    );

    const variantStyles = cn({
      'bg-primary text-primary-foreground hover:bg-primary-dark active:bg-primary-dark':
        variant === 'primary',
      'bg-secondary text-secondary-foreground hover:bg-secondary-dark active:bg-secondary-dark':
        variant === 'secondary',
      'border-2 border-charcoal-900 text-charcoal-900 hover:bg-charcoal-900 hover:text-ivory-50 active:bg-charcoal-950':
        variant === 'outline',
      'bg-transparent text-text-primary hover:bg-charcoal-100 active:bg-charcoal-200':
        variant === 'ghost',
      'bg-[#25D366] text-white hover:bg-[#1DB954] active:bg-[#128C3E]':
        variant === 'whatsapp',
    });

    const sizeStyles = cn({
      'px-5 py-2.5 text-caption': size === 'sm',
      'px-8 py-3.5 text-caption': size === 'md',
      'px-10 py-4 text-body-sm': size === 'lg',
    });

    const magneticStyles = magnetic ? 'magnetic' : '';

    return (
      <button
        ref={ref}
        className={cn(baseStyles, variantStyles, sizeStyles, magneticStyles, className)}
        disabled={disabled || loading}
        aria-busy={loading}
        {...props}
      >
        {loading && (
          <Loader2
            className="w-4 h-4 animate-spin"
            aria-hidden="true"
          />
        )}
        {!loading && icon && iconPosition === 'left' && (
          <span aria-hidden="true">{icon}</span>
        )}
        <span>{children}</span>
        {!loading && icon && iconPosition === 'right' && (
          <span aria-hidden="true">{icon}</span>
        )}
      </button>
    );
  }
);

Button.displayName = 'Button';

export default Button;