'use client';

import { useRef, useEffect, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Image from 'next/image';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/Button';
import { ArrowRight, Star } from 'lucide-react';
import { querySelector, querySelectorAll } from '@/lib/animations';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

interface PopularService {
  id: string;
  name: string;
  category: string;
  description: string;
  image: {
    src: string;
    alt: string;
    width: number;
    height: number;
    placeholder?: string;
  };
  pricing: {
    type: 'enquiry' | 'fixed' | 'range';
    value?: number;
    min?: number;
    max?: number;
    note?: string;
  };
  duration: string;
  isPopular: boolean;
}

const popularServices: PopularService[] = [
  {
    id: 'bridal-hd-makeup',
    name: 'HD Bridal Makeup',
    category: 'Bridal Makeup',
    description: 'High-definition bridal makeup for flawless camera-ready finish with long-lasting wear.',
    image: {
      src: '/images/popular/bridal-hd.jpg',
      alt: 'Bride with HD makeup looking radiant',
      width: 500,
      height: 625,
    },
    pricing: { type: 'enquiry', note: 'Includes trial session' },
    duration: '3–4 hours',
    isPopular: true,
  },
  {
    id: 'bridal-airbrush-makeup',
    name: 'Airbrush Bridal Makeup',
    category: 'Bridal Makeup',
    description: 'Lightweight airbrush application for a natural, pore-less finish that lasts all day.',
    image: {
      src: '/images/popular/bridal-airbrush.jpg',
      alt: 'Bride with airbrush makeup',
      width: 500,
      height: 625,
    },
    pricing: { type: 'enquiry', note: 'Premium airbrush kit used' },
    duration: '3–4 hours',
    isPopular: true,
  },
  {
    id: 'engagement-glam',
    name: 'Engagement Glam Look',
    category: 'Engagement Makeup',
    description: 'Soft glamour with luminous skin, defined eyes, and a statement lip for your ceremony.',
    image: {
      src: '/images/popular/engagement-glam.jpg',
      alt: 'Engagement makeup with soft glam',
      width: 500,
      height: 625,
    },
    pricing: { type: 'enquiry' },
    duration: '2–2.5 hours',
    isPopular: true,
  },
  {
    id: 'reception-bold',
    name: 'Reception Bold Look',
    category: 'Reception Makeup',
    description: 'Dramatic evening look with smoky eyes, contoured features, and bold lip colour.',
    image: {
      src: '/images/popular/reception-bold.jpg',
      alt: 'Reception makeup with bold eyes',
      width: 500,
      height: 625,
    },
    pricing: { type: 'enquiry' },
    duration: '2.5–3 hours',
    isPopular: true,
  },
  {
    id: 'bridal-hair-updo',
    name: 'Bridal Hair Updo',
    category: 'Hair Styling',
    description: 'Elegant updo with fresh flowers or accessories, secured for all-day hold.',
    image: {
      src: '/images/popular/bridal-hair-updo.jpg',
      alt: 'Bridal hair updo with flowers',
      width: 500,
      height: 625,
    },
    pricing: { type: 'enquiry', note: 'Accessories extra' },
    duration: '1.5–2 hours',
    isPopular: false,
  },
  {
    id: 'keratin-treatment',
    name: 'Keratin Smoothening',
    category: 'Hair Spa',
    description: 'Frizz-free, glossy hair with formaldehyde-free keratin treatment lasting 3–4 months.',
    image: {
      src: '/images/popular/keratin.jpg',
      alt: 'Smooth shiny hair after keratin',
      width: 500,
      height: 625,
    },
    pricing: { type: 'range', min: 4500, max: 8500, note: 'Based on hair length' },
    duration: '2–3 hours',
    isPopular: true,
  },
  {
    id: 'hydrating-facial',
    name: 'Hydrating Skin Ritual',
    category: 'Skin Rituals',
    description: 'Multi-step facial with hyaluronic acid infusion for deep hydration and glow.',
    image: {
      src: '/images/popular/hydrating-facial.jpg',
      alt: 'Relaxing facial treatment',
      width: 500,
      height: 625,
    },
    pricing: { type: 'enquiry' },
    duration: '60–75 mins',
    isPopular: false,
  },
  {
    id: 'bridal-nail-art',
    name: 'Bridal Nail Art',
    category: 'Nail Art',
    description: 'Custom hand-painted bridal designs with crystals, foil, and 3D embellishments.',
    image: {
      src: '/images/popular/bridal-nails.jpg',
      alt: 'Intricate bridal nail art',
      width: 500,
      height: 625,
    },
    pricing: { type: 'enquiry', note: 'Design complexity varies' },
    duration: '90–120 mins',
    isPopular: true,
  },
];

export function PopularServices() {
  const sectionRef = useRef<HTMLElement>(null);
  const carouselRef = useRef<HTMLDivElement>(null);
  const [scrollPosition, setScrollPosition] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        querySelector(sectionRef.current, '.section-header'),
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      if (!isMobile && carouselRef.current) {
        const cards = querySelectorAll(carouselRef.current, ':scope > *');
        gsap.fromTo(
          cards,
          { opacity: 0, y: 50 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            ease: 'power3.out',
            stagger: 0.1,
            scrollTrigger: {
              trigger: carouselRef.current,
              start: 'top 85%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [isMobile]);

  const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
    setScrollPosition(e.currentTarget.scrollLeft);
  };

  const formatPrice = (pricing: PopularService['pricing']) => {
    switch (pricing.type) {
      case 'enquiry':
        return 'Price on Enquiry';
      case 'fixed':
        return `₹${pricing.value?.toLocaleString('en-IN')}`;
      case 'range':
        return `₹${pricing.min?.toLocaleString('en-IN')} – ₹${pricing.max?.toLocaleString('en-IN')}`;
      default:
        return 'Price on Enquiry';
    }
  };

  const scrollToService = (id: string) => {
    const target = document.getElementById(id);
    if (target && carouselRef.current) {
      const scrollLeft = target.offsetLeft - 24;
      carouselRef.current.scrollTo({ left: scrollLeft, behavior: 'smooth' });
    }
  };

  return (
    <section
      ref={sectionRef}
      id="popular-services"
      className="section bg-surface"
      aria-labelledby="popular-title"
    >
      <div className="container-custom">
        <header className="section-header">
          <span className="section-tag">Most Loved</span>
          <h2 id="popular-title" className="section-title">
            Popular Services
          </h2>
          <p className="section-subtitle">
            Our most requested beauty experiences, loved by brides and clients
            across Mathura for their quality and artistry.
          </p>
        </header>

        {isMobile ? (
          <div
            ref={carouselRef}
            className="mt-12 lg:mt-16 horizontal-scroll snap-x snap-mandatory flex gap-4 pb-8 -mx-5 px-5 lg:mx-0 lg:px-0 lg:pb-0"
            onScroll={handleScroll}
            role="region"
            aria-label="Popular services carousel"
          >
            {popularServices.map((service) => (
              <article
                key={service.id}
                id={service.id}
                className="service-card snap-start flex-shrink-0 w-[280px] sm:w-[320px]"
              >
                <div className="service-card-image relative aspect-[4/5] overflow-hidden bg-charcoal-100">
                  <Image
                    src={service.image.src}
                    alt={service.image.alt}
                    width={service.image.width}
                    height={service.image.height}
                    fill
                    className="object-cover transition-transform duration-slower ease-out-expo group-hover:scale-105"
                    sizes="320px"
                    placeholder={service.image.placeholder ? 'blur' : 'empty'}
                    blurDataURL={service.image.placeholder || ''}
                  />
                  {service.isPopular && (
                    <span className="absolute top-3 left-3 px-2 py-1 text-xs font-medium uppercase tracking-wider bg-primary text-primary-foreground rounded-full">
                      Popular
                    </span>
                  )}
                </div>
                <div className="service-card-content p-6">
                  <p className="service-card-category">{service.category}</p>
                  <h3 className="service-card-title">{service.name}</h3>
                  <p className="service-card-description">{service.description}</p>
                  <div className="service-card-footer flex items-center justify-between pt-4 border-t border-border-light">
                    <div className="flex items-center gap-4 text-body-sm text-text-secondary">
                      <span className="flex items-center gap-1">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        {service.duration}
                      </span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="service-card-price">{formatPrice(service.pricing)}</span>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-auto px-3 py-2 text-caption"
                        icon={<ArrowRight className="w-4 h-4" />}
                        iconPosition="right"
                        onClick={() => {
                          const target = document.querySelector('#booking');
                          if (target) {
                            const header = document.querySelector('header');
                            const headerHeight = header?.offsetHeight || 80;
                            const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - headerHeight;
                            window.scrollTo({ top: targetPosition, behavior: 'smooth' });
                          }
                        }}
                      >
                        Enquire
                      </Button>
                    </div>
                  </div>
                  {service.pricing.note && (
                    <p className="text-caption text-text-muted mt-3 pt-3 border-t border-border-light">
                      {service.pricing.note}
                    </p>
                  )}
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div
            ref={carouselRef}
            className="mt-12 lg:mt-16 grid gap-6 lg:grid-cols-4"
            role="list"
            aria-label="Popular services"
          >
            {popularServices.map((service) => (
              <article
                key={service.id}
                id={service.id}
                className="service-card"
              >
                <div className="service-card-image relative aspect-[4/5] overflow-hidden bg-charcoal-100">
                  <Image
                    src={service.image.src}
                    alt={service.image.alt}
                    width={service.image.width}
                    height={service.image.height}
                    fill
                    className="object-cover transition-transform duration-slower ease-out-expo group-hover:scale-105"
                    sizes="(max-width: 1024px) 50vw, 25vw"
                    placeholder={service.image.placeholder ? 'blur' : 'empty'}
                    blurDataURL={service.image.placeholder || ''}
                  />
                  {service.isPopular && (
                    <span className="absolute top-3 left-3 px-2 py-1 text-xs font-medium uppercase tracking-wider bg-primary text-primary-foreground rounded-full">
                      Popular
                    </span>
                  )}
                </div>
                <div className="service-card-content p-6">
                  <p className="service-card-category">{service.category}</p>
                  <h3 className="service-card-title">{service.name}</h3>
                  <p className="service-card-description">{service.description}</p>
                  <div className="service-card-footer flex items-center justify-between pt-4 border-t border-border-light">
                    <div className="flex items-center gap-4 text-body-sm text-text-secondary">
                      <span className="flex items-center gap-1">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        {service.duration}
                      </span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="service-card-price">{formatPrice(service.pricing)}</span>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-auto px-3 py-2 text-caption"
                        icon={<ArrowRight className="w-4 h-4" />}
                        iconPosition="right"
                        onClick={() => {
                          const target = document.querySelector('#booking');
                          if (target) {
                            const header = document.querySelector('header');
                            const headerHeight = header?.offsetHeight || 80;
                            const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - headerHeight;
                            window.scrollTo({ top: targetPosition, behavior: 'smooth' });
                          }
                        }}
                      >
                        Enquire
                      </Button>
                    </div>
                  </div>
                  {service.pricing.note && (
                    <p className="text-caption text-text-muted mt-3 pt-3 border-t border-border-light">
                      {service.pricing.note}
                    </p>
                  )}
                </div>
              </article>
            ))}
          </div>
        )}

        <div className="mt-12 lg:mt-16 text-center">
          <Button
            variant="outline"
            size="lg"
            icon={<ArrowRight className="w-5 h-5" />}
            iconPosition="right"
            onClick={() => {
              const target = document.querySelector('#booking');
              if (target) {
                const header = document.querySelector('header');
                const headerHeight = header?.offsetHeight || 80;
                const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - headerHeight;
                window.scrollTo({ top: targetPosition, behavior: 'smooth' });
              }
            }}
          >
            Book Your Appointment
          </Button>
        </div>
      </div>
    </section>
  );
}