'use client';

import { forwardRef, HTMLAttributes } from 'react';
import { cn } from '@/lib/utils';
import Image from 'next/image';

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'hover' | 'elevated';
  padding?: 'none' | 'sm' | 'md' | 'lg';
  as?: React.ElementType;
}

export const Card = forwardRef<HTMLDivElement, CardProps>(
  (
    {
      className,
      variant = 'default',
      padding = 'md',
      as: Component = 'div',
      children,
      ...props
    },
    ref
  ) => {
    const variantStyles = cn({
      'bg-surface-elevated rounded-lg overflow-hidden transition-all duration-slow ease-out-expo': true,
      'hover:shadow-large hover:-translate-y-1': variant === 'hover',
      'shadow-medium': variant === 'elevated',
    });

    const paddingStyles = cn({
      'p-0': padding === 'none',
      'p-4': padding === 'sm',
      'p-6': padding === 'md',
      'p-8': padding === 'lg',
    });

    return (
      <Component
        ref={ref}
        className={cn(variantStyles, paddingStyles, className)}
        {...props}
      >
        {children}
      </Component>
    );
  }
);

Card.displayName = 'Card';

export interface ServiceCardProps {
  image: {
    src: string;
    alt: string;
    width: number;
    height: number;
    placeholder?: string;
  };
  category: string;
  title: string;
  description: string;
  price: {
    type: 'enquiry' | 'fixed' | 'range';
    value?: number;
    min?: number;
    max?: number;
    note?: string;
  };
  duration: string;
  onAction: () => void;
  actionLabel?: string;
  isPopular?: boolean;
  className?: string;
}

export function ServiceCard({
  image,
  category,
  title,
  description,
  price,
  duration,
  onAction,
  actionLabel = 'Enquire Now',
  isPopular = false,
  className,
}: ServiceCardProps) {
  const formatPrice = () => {
    switch (price.type) {
      case 'enquiry':
        return 'Price on Enquiry';
      case 'fixed':
        return `₹${price.value?.toLocaleString('en-IN')}`;
      case 'range':
        return `₹${price.min?.toLocaleString('en-IN')} - ₹${price.max?.toLocaleString('en-IN')}`;
      default:
        return 'Price on Enquiry';
    }
  };

  return (
    <article className={cn('service-card', className)}>
      <div className="service-card-image relative aspect-[4/5] overflow-hidden bg-charcoal-100">
        <Image
          src={image.src}
          alt={image.alt}
          width={image.width}
          height={image.height}
          fill
          className="object-cover transition-transform duration-slower ease-out-expo group-hover:scale-105"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          placeholder={image.placeholder ? 'blur' : 'empty'}
          blurDataURL={image.placeholder || ''}
        />
        {isPopular && (
          <span className="absolute top-3 left-3 px-2 py-1 text-xs font-medium uppercase tracking-wider bg-primary text-primary-foreground rounded-full">
            Popular
          </span>
        )}
      </div>
      <div className="service-card-content p-6">
        <p className="service-card-category">{category}</p>
        <h3 className="service-card-title">{title}</h3>
        <p className="service-card-description">{description}</p>
        <div className="service-card-footer flex items-center justify-between pt-4 border-t border-border-light">
          <div className="flex items-center gap-4 text-body-sm text-text-secondary">
            <span className="flex items-center gap-1">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              {duration}
            </span>
          </div>
          <div className="flex items-center gap-3">
            <span className="service-card-price">{formatPrice()}</span>
            <button
              onClick={onAction}
              className="service-card-action flex items-center gap-1"
              aria-label={`Enquire about ${title}`}
            >
              {actionLabel}
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </button>
          </div>
        </div>
        {price.note && (
          <p className="text-caption text-text-muted mt-3 pt-3 border-t border-border-light">
            {price.note}
          </p>
        )}
      </div>
    </article>
  );
}

export interface TestimonialCardProps {
  clientName: string;
  location: string;
  service: string;
  rating: number;
  text: string;
  date: string;
  avatar?: {
    src: string;
    alt: string;
  };
  className?: string;
}

export function TestimonialCard({
  clientName,
  location,
  service,
  rating,
  text,
  date,
  avatar,
  className,
}: TestimonialCardProps) {
  return (
    <article className={cn('testimonial-card', className)}>
      <div className="testimonial-rating" aria-label={`${rating} out of 5 stars`}>
        {[...Array(5)].map((_, i) => (
          <svg
            key={i}
            className={cn('w-5 h-5', i < rating ? 'text-champagne-500 fill-current' : 'text-charcoal-300')}
            fill="currentColor"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
          </svg>
        ))}
      </div>
      <blockquote className="testimonial-text">
        &quot;{text}&quot;
      </blockquote>
      <footer className="testimonial-author">
        {avatar ? (
          <Image unoptimized
            src={avatar.src}
            alt={avatar.alt}
            className="testimonial-avatar"
            width={48}
            height={48}
          />
        ) : (
          <div className="testimonial-avatar" aria-hidden="true">
            {clientName.split(' ').map(n => n[0]).join('').slice(0, 2)}
          </div>
        )}
        <div>
          <p className="testimonial-name">{clientName}</p>
          <p className="testimonial-location">{location} · {service}</p>
        </div>
      </footer>
    </article>
  );
}

export interface GalleryCardProps {
  image: {
    src: string;
    alt: string;
    width: number;
    height: number;
    placeholder?: string;
  };
  category: string;
  title: string;
  onClick: () => void;
  isLarge?: boolean;
  isExtraLarge?: boolean;
  className?: string;
}

export function GalleryCard({
  image,
  category,
  title,
  onClick,
  isLarge = false,
  isExtraLarge = false,
  className,
}: GalleryCardProps) {
  return (
    <article
      className={cn(
        'gallery-item group relative overflow-hidden rounded-lg bg-charcoal-100 cursor-pointer',
        isLarge && 'gallery-item-lg',
        isExtraLarge && 'gallery-item-xl',
        className
      )}
      onClick={onClick}
      onKeyDown={(e) => e.key === 'Enter' && onClick()}
      tabIndex={0}
      role="button"
      aria-label={`View ${title} in gallery`}
    >
      <Image
        src={image.src}
        alt={image.alt}
        width={image.width}
        height={image.height}
        fill
        className="object-cover transition-transform duration-slower ease-out-expo group-hover:scale-105"
        sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
        placeholder={image.placeholder ? 'blur' : 'empty'}
        blurDataURL={image.placeholder || ''}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-slow flex flex-col justify-end p-6">
        <span className="text-overline text-primary mb-1">{category}</span>
        <h3 className="text-heading-sm text-white">{title}</h3>
      </div>
    </article>
  );
}
