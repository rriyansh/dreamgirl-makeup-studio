'use client';

import { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Image from 'next/image';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/Button';
import { ArrowRight, Sparkles, Droplets, Scissors, Leaf, Sun } from 'lucide-react';
import { querySelector, querySelectorAll } from '@/lib/animations';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

interface HairService {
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

const hairServices: HairService[] = [
  {
    id: 'hair-spa',
    name: 'Signature Hair Spa',
    description:
      'A luxurious deep-conditioning ritual that restores moisture, repairs damage, and revives dull hair. Customised with premium masks and oils based on your hair type and concerns.',
    benefits: [
      'Deep hydration & nourishment',
      'Repairs split ends & breakage',
      'Improves elasticity & shine',
      'Scalp massage for circulation',
      'Customised mask selection',
    ],
    image: {
      src: '/images/hair/hair-spa.jpg',
      alt: 'Hair spa treatment with steam',
      width: 600,
      height: 750,
    },
    pricing: { type: 'enquiry' },
    duration: '60–75 mins',
    icon: <Droplets className="w-6 h-6" />,
  },
  {
    id: 'keratin',
    name: 'Keratin Smoothening',
    description:
      'Formaldehyde-free keratin treatment that eliminates frizz, reduces curl by 80–90%, and delivers glossy, manageable hair for 3–4 months. Safe for coloured and chemically treated hair.',
    benefits: [
      'Frizz-free for 3–4 months',
      'Reduces styling time by half',
      'Safe for coloured hair',
      'Adds intense shine',
      'Strengthens hair shaft',
    ],
    image: {
      src: '/images/hair/keratin.jpg',
      alt: 'Smooth shiny hair after keratin treatment',
      width: 600,
      height: 750,
    },
    pricing: { type: 'range', min: 4500, max: 8500, note: 'Based on hair length & density' },
    duration: '2–3 hours',
    icon: <Sparkles className="w-6 h-6" />,
  },
  {
    id: 'smoothening',
    name: 'Hair Smoothening',
    description:
      'A gentle alternative to keratin for those seeking natural movement with controlled frizz. Ideal for wavy hair types wanting smoother texture without pin-straight results.',
    benefits: [
      'Natural-looking smoothness',
      'Retains natural wave pattern',
      'Less chemical intensive',
      'Lasts 2–3 months',
      'Suitable for fine hair',
    ],
    image: {
      src: '/images/hair/smoothening.jpg',
      alt: 'Naturally smooth hair after treatment',
      width: 600,
      height: 750,
    },
    pricing: { type: 'range', min: 3500, max: 6500, note: 'Based on hair length' },
    duration: '1.5–2.5 hours',
    icon: <Leaf className="w-6 h-6" />,
  },
  {
    id: 'balayage',
    name: 'Balayage & Highlights',
    description:
      'Hand-painted, sun-kissed colour technique for natural-looking dimension. From subtle caramel tones to bold platinum — customised to your skin tone and maintenance preference.',
    benefits: [
      'Natural grow-out, no harsh lines',
      'Customised tone placement',
      'Low-maintenance colour',
      'Adds depth & movement',
      'Suitable for all base colours',
    ],
    image: {
      src: '/images/hair/balayage.jpg',
      alt: 'Balayage highlights on long hair',
      width: 600,
      height: 750,
    },
    pricing: { type: 'range', min: 4000, max: 9000, note: 'Based on coverage & technique' },
    duration: '2–3.5 hours',
    icon: <Sun className="w-6 h-6" />,
  },
  {
    id: 'hair-styling',
    name: 'Occasion Hair Styling',
    description:
      'Professional styling for weddings, parties, and events. From elegant updos and braids to Hollywood waves and sleek ponytails — secured with premium products for all-day hold.',
    benefits: [
      'Bridal & party updos',
      'Braids & romantic waves',
      'Fresh flower integration',
      'Extension blending',
      'Touch-up kit provided',
    ],
    image: {
      src: '/images/hair/styling.jpg',
      alt: 'Elegant bridal updo with flowers',
      width: 600,
      height: 750,
    },
    pricing: { type: 'enquiry' },
    duration: '45–90 mins',
    icon: <Scissors className="w-6 h-6" />,
  },
  {
    id: 'hair-care-rituals',
    name: 'Custom Hair Care Rituals',
    description:
      'Personalised treatment plans for specific concerns — hair fall control, dandruff management, volume boosting, or colour protection. Includes take-home regimen guidance.',
    benefits: [
      'Scalp analysis & diagnosis',
      'Targeted treatment protocol',
      'Professional product recommendations',
      'Follow-up schedule',
      'Home care routine card',
    ],
    image: {
      src: '/images/hair/care-rituals.jpg',
      alt: 'Hair care products and treatment',
      width: 600,
      height: 750,
    },
    pricing: { type: 'enquiry' },
    duration: '45–60 mins',
    icon: <Leaf className="w-6 h-6" />,
  },
];

export function HairCareStudio() {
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
        querySelectorAll(sectionRef.current, '.hair-service-card'),
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          ease: 'power3.out',
          stagger: 0.1,
          scrollTrigger: {
            trigger: querySelector(sectionRef.current, '.hair-services-grid'),
            start: 'top 85%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const formatPrice = (pricing: HairService['pricing']) => {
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
      id="hair-care"
      className="section bg-surface"
      aria-labelledby="hair-title"
    >
      <div className="container-custom">
        <header className="section-header">
          <span className="section-tag">Hair Atelier</span>
          <h2 id="hair-title" className="section-title">
            Hair Care Studio
          </h2>
          <p className="section-subtitle">
            Expert hair treatments and styling using premium professional products.
            From restorative spa rituals to transformative colour — healthy hair, beautiful results.
          </p>
        </header>

        <div className="hair-services-grid mt-12 lg:mt-16 grid gap-6 lg:grid-cols-3">
          {hairServices.map((service) => (
            <article
              key={service.id}
              className="hair-service-card card card-hover"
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
            Book Hair Consultation
          </Button>
        </div>
      </div>
    </section>
  );
}