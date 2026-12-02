'use client';

import { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Image from 'next/image';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/Button';
import { ArrowRight, Sparkles, Droplets, Leaf, Heart, Shield, Sun } from 'lucide-react';
import { querySelector, querySelectorAll } from '@/lib/animations';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

interface SkinService {
  id: string;
  name: string;
  description: string;
  benefits: string[];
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

const skinServices: SkinService[] = [
  {
    id: 'hydrating-facial',
    name: 'Hydrating Skin Ritual',
    description:
      'A multi-layered hydration facial using hyaluronic acid serums, ceramides, and barrier-repair ingredients. Restores plumpness, radiance, and comfort to dehydrated skin.',
    benefits: [
      'Deep cellular hydration',
      'Barrier repair & strengthening',
      'Plumps fine lines',
      'Restores radiant glow',
      'Suitable for sensitive skin',
    ],
    image: {
      src: '/images/skin/hydrating-facial.jpg',
      alt: 'Relaxing hydrating facial treatment',
      width: 600,
      height: 750,
    },
    pricing: { type: 'enquiry' },
    duration: '60–75 mins',
    icon: <Droplets className="w-6 h-6" />,
  },
  {
    id: 'custom-facial',
    name: 'Customised Facial Experience',
    description:
      'Bespoke facial designed after detailed skin analysis. Combines targeted actives — vitamin C, retinol, peptides, AHAs/BHAs — with professional modalities for your specific concerns.',
    benefits: [
      'Personalised skin diagnosis',
      'Targeted active ingredients',
      'Professional extraction if needed',
      'LED light therapy option',
      'Post-facial home care plan',
    ],
    image: {
      src: '/images/skin/custom-facial.jpg',
      alt: 'Customised facial with LED therapy',
      width: 600,
      height: 750,
    },
    pricing: { type: 'enquiry' },
    duration: '75–90 mins',
    icon: <Sparkles className="w-6 h-6" />,
  },
  {
    id: 'pre-bridal-skin',
    name: 'Pre-Bridal Skin Preparation',
    description:
      'A structured 3–6 month program starting with skin analysis and progressing through targeted treatments. Addresses acne, pigmentation, texture, and dullness for flawless wedding-day skin.',
    benefits: [
      'Long-term skin transformation',
      'Acne & scar management',
      'Pigmentation correction',
      'Texture refinement',
      'Monthly progress reviews',
      'Wedding week emergency protocol',
    ],
    image: {
      src: '/images/skin/pre-bridal.jpg',
      alt: 'Pre-bridal skin treatment progress',
      width: 600,
      height: 750,
    },
    pricing: { type: 'range', min: 15000, max: 45000, note: 'Based on program duration & treatments' },
    duration: 'Monthly sessions',
    icon: <Heart className="w-6 h-6" />,
  },
  {
    id: 'gentle-waxing',
    name: 'Gentle Waxing & Hair Removal',
    description:
      'Premium hard and soft wax formulations for sensitive areas. Pre- and post-wax care with soothing botanicals to prevent irritation and ingrown hairs.',
    benefits: [
      'Low-temperature hard wax',
      'Pre-wax cleansing oil',
      'Post-wax calming mask',
      'Ingrown hair prevention',
      'Suitable for face & body',
    ],
    image: {
      src: '/images/skin/waxing.jpg',
      alt: 'Gentle waxing with soothing aftercare',
      width: 600,
      height: 750,
    },
    pricing: { type: 'enquiry' },
    duration: '15–45 mins',
    icon: <Leaf className="w-6 h-6" />,
  },
  {
    id: 'brightening',
    name: 'Brightening & Pigmentation Care',
    description:
      'Targeted treatments for sun damage, melasma, and post-inflammatory hyperpigmentation. Combines professional peels, brightening serums, and sun protection education.',
    benefits: [
      'Professional-grade peels',
      'Tyrosinase inhibitors',
      'Vitamin C infusion',
      'Strict SPF protocol',
      'Maintenance regimen',
    ],
    image: {
      src: '/images/skin/brightening.jpg',
      alt: 'Brightening facial treatment',
      width: 600,
      height: 750,
    },
    pricing: { type: 'enquiry' },
    duration: '60–75 mins',
    icon: <Sun className="w-6 h-6" />,
  },
  {
    id: 'anti-aging',
    name: 'Anti-Ageing & Firming Ritual',
    description:
      'Collagen-stimulating facial with peptides, growth factors, and microcurrent technology. Lifts, firms, and improves elasticity for a more youthful contour.',
    benefits: [
      'Microcurrent lifting',
      'Peptide & growth factor infusion',
      'Collagen stimulation',
      'Contour definition',
      'Immediate & cumulative results',
    ],
    image: {
      src: '/images/skin/anti-aging.jpg',
      alt: 'Anti-ageing facial with microcurrent',
      width: 600,
      height: 750,
    },
    pricing: { type: 'enquiry' },
    duration: '75–90 mins',
    icon: <Shield className="w-6 h-6" />,
  },
];

export function SkinBeautyRituals() {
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
        querySelectorAll(sectionRef.current, '.skin-service-card'),
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          ease: 'power3.out',
          stagger: 0.1,
          scrollTrigger: {
            trigger: querySelector(sectionRef.current, '.skin-services-grid'),
            start: 'top 85%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const formatPrice = (pricing: SkinService['pricing']) => {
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
      id="skin-beauty"
      className="section bg-background"
      aria-labelledby="skin-title"
    >
      <div className="container-custom">
        <header className="section-header">
          <span className="section-tag">Skin Sanctuary</span>
          <h2 id="skin-title" className="section-title">
            Skin & Beauty Rituals
          </h2>
          <p className="section-subtitle">
            Bespoke skincare treatments using clinical-grade actives and luxurious formulations.
            From deep hydration to pre-bridal transformation — healthy skin is the ultimate luxury.
          </p>
        </header>

        <div className="skin-services-grid mt-12 lg:mt-16 grid gap-6 lg:grid-cols-3">
          {skinServices.map((service) => (
            <article
              key={service.id}
              className="skin-service-card card card-hover"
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
                  {service.benefits.map((benefit, i) => (
                    <li key={i} className="flex items-start gap-2 text-body-sm text-text-secondary">
                      <span className="flex-shrink-0 w-4 h-4 rounded-full border border-primary/30 flex items-center justify-center text-primary mt-0.5">
                        <svg className="w-2.5 h-2.5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                          <path d="M20 6L9 17l-5-5" />
                        </svg>
                      </span>
                      {benefit}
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
            Book Skin Consultation
          </Button>
        </div>
      </div>
    </section>
  );
}