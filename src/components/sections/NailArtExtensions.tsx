'use client';

import { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Image from 'next/image';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/Button';
import { ArrowRight, Sparkles, Gem, Palette, Flower2, Star } from 'lucide-react';
import { querySelector, querySelectorAll } from '@/lib/animations';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

interface NailService {
  id: string;
  name: string;
  description: string;
  features: string[];
  image: {
    src: string;
    alt: string;
    width: number;
    height: number;
    placeholder?: string;
  };
  pricing: {
    type: 'enquiry' | 'range';
    min?: number;
    max?: number;
    note?: string;
  };
  duration: string;
  icon: React.ReactNode;
}

const nailServices: NailService[] = [
  {
    id: 'gel-extensions',
    name: 'Gel Nail Extensions',
    description:
      'Lightweight, flexible gel extensions that mimic natural nails. Applied with premium builder gel for strength and a high-gloss finish lasting 3–4 weeks.',
    features: [
      'Natural look & feel',
      'No damage to natural nail',
      'High-gloss chip-resistant finish',
      'Custom length & shape',
      'Soak-off removal',
    ],
    image: {
      src: '/images/nails/gel-extensions.jpg',
      alt: 'Elegant gel nail extensions',
      width: 600,
      height: 750,
    },
    pricing: { type: 'range', min: 2500, max: 4000, note: 'Includes gel polish colour' },
    duration: '90–120 mins',
    icon: <Gem className="w-6 h-6" />,
  },
  {
    id: 'acrylic-extensions',
    name: 'Acrylic Nail Extensions',
    description:
      'Classic acrylic extensions for maximum strength and durability. Ideal for active lifestyles or those wanting dramatic length. Sculpted to your preferred shape.',
    features: [
      'Maximum strength & durability',
      'Dramatic length achievable',
      'Perfect for nail art base',
      'Long-lasting 3–4 weeks',
      'Professional removal',
    ],
    image: {
      src: '/images/nails/acrylic-extensions.jpg',
      alt: 'Acrylic nail extensions with design',
      width: 600,
      height: 750,
    },
    pricing: { type: 'range', min: 2200, max: 3800, note: 'Includes polish or basic art' },
    duration: '90–120 mins',
    icon: <Sparkles className="w-6 h-6" />,
  },
  {
    id: 'polygel-extensions',
    name: 'PolyGel Extensions',
    description:
      'The best of both worlds — lightweight like gel, strong like acrylic. Odour-free application with a putty-like consistency for precise sculpting.',
    features: [
      'Lightweight yet strong',
      'Odour-free application',
      'Flexible, natural movement',
      'Easy to shape & sculpt',
      'Gentle on natural nails',
    ],
    image: {
      src: '/images/nails/polygel.jpg',
      alt: 'PolyGel nail extensions',
      width: 600,
      height: 750,
    },
    pricing: { type: 'range', min: 2800, max: 4500, note: 'Includes gel colour' },
    duration: '90–120 mins',
    icon: <Gem className="w-6 h-6" />,
  },
  {
    id: 'bridal-nail-art',
    name: 'Bridal Nail Art',
    description:
      'Exquisite hand-painted designs for your wedding day. From delicate lace patterns and floral motifs to 3D embellishments, crystals, and foil work — coordinated with your ensemble.',
    features: [
      'Custom design consultation',
      'Hand-painted artistry',
      '3D embellishments & crystals',
      'Foil, chrome & glitter accents',
      'Matching toes included',
      'Trial session available',
    ],
    image: {
      src: '/images/nails/bridal-nail-art.jpg',
      alt: 'Intricate bridal nail art with crystals',
      width: 600,
      height: 750,
    },
    pricing: { type: 'enquiry', note: 'Based on design complexity' },
    duration: '2–3 hours',
    icon: <Flower2 className="w-6 h-6" />,
  },
  {
    id: 'gel-polish',
    name: 'Gel Polish & Manicure',
    description:
      'Premium gel polish manicure with cuticle care, shaping, and high-shine finish. 200+ shades from subtle nudes to bold statements. Chip-free for 2–3 weeks.',
    features: [
      'Complete cuticle care',
      'Precision shaping',
      '200+ premium shades',
      'High-gloss finish',
      'Quick LED cure',
      'Express option available',
    ],
    image: {
      src: '/images/nails/gel-polish.jpg',
      alt: 'Gel polish manicure in elegant nude',
      width: 600,
      height: 750,
    },
    pricing: { type: 'range', min: 800, max: 1500, note: 'Art & extensions extra' },
    duration: '45–60 mins',
    icon: <Palette className="w-6 h-6" />,
  },
  {
    id: 'nail-art-designs',
    name: 'Creative Nail Art Designs',
    description:
      'Seasonal collections, trend designs, and custom artwork. From minimalist negative space to elaborate 3D sculptures — express your style on a miniature canvas.',
    features: [
      'Seasonal trend collections',
      'Custom design requests',
      '3D sculpted elements',
      'Chrome, cat-eye, holographic',
      'Character & thematic art',
      'Coordinate with occasions',
    ],
    image: {
      src: '/images/nails/nail-art.jpg',
      alt: 'Creative nail art designs',
      width: 600,
      height: 750,
    },
    pricing: { type: 'enquiry', note: 'Per nail or full set pricing' },
    duration: '60–120 mins',
    icon: <Star className="w-6 h-6" />,
  },
];

export function NailArtExtensions() {
  const sectionRef = useRef<HTMLElement>(null);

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

      gsap.fromTo(
        querySelectorAll(sectionRef.current, '.nail-service-card'),
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          ease: 'power3.out',
          stagger: 0.1,
          scrollTrigger: {
            trigger: querySelector(sectionRef.current, '.nail-services-grid'),
            start: 'top 85%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const formatPrice = (pricing: NailService['pricing']) => {
    switch (pricing.type) {
      case 'enquiry':
        return 'Price on Enquiry';
      case 'range':
        return `₹${pricing.min?.toLocaleString('en-IN')} – ₹${pricing.max?.toLocaleString('en-IN')}`;
      default:
        return 'Price on Enquiry';
    }
  };

  return (
    <section
      ref={sectionRef}
      id="nails"
      className="section bg-surface"
      aria-labelledby="nails-title"
    >
      <div className="container-custom">
        <header className="section-header">
          <span className="section-tag">Nail Atelier</span>
          <h2 id="nails-title" className="section-title">
            Nail Art & Extensions
          </h2>
          <p className="section-subtitle">
            Artistic nail design meets premium extensions. From bridal masterpieces to everyday
            elegance — your fingertips deserve the finest attention to detail.
          </p>
        </header>

        <div className="nail-services-grid mt-12 lg:mt-16 grid gap-6 lg:grid-cols-3">
          {nailServices.map((service) => (
            <article
              key={service.id}
              className="nail-service-card card card-hover"
            >
              <div className="relative aspect-[4/5] overflow-hidden bg-charcoal-100">
                <Image
                  src={service.image.src}
                  alt={service.image.alt}
                  width={service.image.width}
                  height={service.image.height}
                  fill
                  className="object-cover transition-transform duration-slower ease-out-expo group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  placeholder={service.image.placeholder ? 'blur' : 'empty'}
                  blurDataURL={service.image.placeholder || ''}
                />
              </div>
              <div className="p-6 space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-blush-100 flex items-center justify-center text-primary">
                    {service.icon}
                  </div>
                  <h3 className="text-heading-sm text-text-primary">{service.name}</h3>
                </div>
                <p className="text-body-sm text-text-secondary">{service.description}</p>
                <ul className="space-y-2" role="list">
                  {service.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-2 text-body-sm text-text-secondary">
                      <span className="flex-shrink-0 w-4 h-4 rounded-full border border-primary/30 flex items-center justify-center text-primary mt-0.5">
                        <svg className="w-2.5 h-2.5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                          <path d="M20 6L9 17l-5-5" />
                        </svg>
                      </span>
                      {feature}
                    </li>
                  ))}
                </ul>
                <div className="pt-4 border-t border-border-light flex items-center justify-between">
                  <div className="flex items-center gap-3 text-body-sm text-text-secondary">
                    <span className="flex items-center gap-1">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      {service.duration}
                    </span>
                  </div>
                  <span className="text-body-sm font-medium text-text-primary">{formatPrice(service.pricing)}</span>
                </div>
                {service.pricing.note && (
                  <p className="text-caption text-text-muted">{service.pricing.note}</p>
                )}
              </div>
            </article>
          ))}
        </div>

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
            Book Nail Appointment
          </Button>
        </div>
      </div>
    </section>
  );
}