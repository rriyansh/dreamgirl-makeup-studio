'use client';

import { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Image from 'next/image';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/Button';
import { ArrowRight, Sparkles, Shield, Heart, Users, Award, Truck, Wifi, Accessibility } from 'lucide-react';
import { querySelector, querySelectorAll } from '@/lib/animations';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

interface StudioArea {
  id: string;
  name: string;
  description: string;
  image: {
    src: string;
    alt: string;
    width: number;
    height: number;
    placeholder?: string;
  };
  features: string[];
}

const studioAreas: StudioArea[] = [
  {
    id: 'reception',
    name: 'Welcome Reception',
    description:
      'Our elegant reception area sets the tone for your beauty journey. Comfortable seating, refreshments, and a calm atmosphere to begin your experience.',
    image: {
      src: '/images/studio/reception.jpg',
      alt: 'DreamGirl studio reception area',
      width: 800,
      height: 600,
    },
    features: ['Complimentary beverages', 'Bridal magazines & lookbooks', 'Consultation corner', 'Fully accessible entry'],
  },
  {
    id: 'makeup-station',
    name: 'Makeup Stations',
    description:
      'Three professionally lit makeup stations with Hollywood mirrors, ergonomic chairs, and premium product displays. Each station offers privacy and personalised attention.',
    image: {
      src: '/images/studio/makeup-station.jpg',
      alt: 'Professional makeup station with lighting',
      width: 800,
      height: 600,
    },
    features: ['Hollywood vanity mirrors', 'Adjustable colour temperature', 'Ergonomic client chairs', 'Individual product trays'],
  },
  {
    id: 'hair-station',
    name: 'Hair Styling Suite',
    description:
      'Dedicated hair suite with wash basins, styling chairs, and a curated selection of professional haircare brands. Designed for comfort during longer treatments.',
    image: {
      src: '/images/studio/hair-station.jpg',
      alt: 'Hair styling suite with wash area',
      width: 800,
      height: 600,
    },
    features: ['Ergonomic wash basins', 'Heat-protected styling stations', 'Premium tool sterilisation', 'Private curtain option'],
  },
  {
    id: 'skin-room',
    name: 'Skin Treatment Room',
    description:
      'A tranquil, dimmable treatment room for facials and skin rituals. Equipped with steamers, LED therapy, and high-frequency devices in a serene setting.',
    image: {
      src: '/images/studio/skin-room.jpg',
      alt: 'Skin treatment room with steamer',
      width: 800,
      height: 600,
    },
    features: ['Dimmable ambient lighting', 'Professional steamer & extractor', 'LED light therapy panel', 'Soundproofed for relaxation'],
  },
  {
    id: 'nail-bar',
    name: 'Nail Art Bar',
    description:
      'A bright, ventilated nail bar with ergonomic manicure tables, pedicure spa chairs, and an extensive gel polish wall. Strict hygiene protocols observed.',
    image: {
      src: '/images/studio/nail-bar.jpg',
      alt: 'Nail art bar with polish wall',
      width: 800,
      height: 600,
    },
    features: ['Ventilation system', 'Autoclave sterilisation', 'Disposable liner pedicure chairs', '200+ gel shades displayed'],
  },
  {
    id: 'waiting-area',
    name: 'Client Lounge',
    description:
      'A comfortable waiting area for companions with WiFi, charging stations, and reading material. Thoughtfully designed for those accompanying clients.',
    image: {
      src: '/images/studio/waiting-area.jpg',
      alt: 'Client waiting lounge',
      width: 800,
      height: 600,
    },
    features: ['High-speed WiFi', 'USB charging ports', 'Bridal & fashion magazines', 'Complimentary refreshments'],
  },
];

const studioFeatures = [
  { icon: Shield, title: 'Hygiene First', description: 'Medical-grade sterilisation, disposable liners, and strict sanitation protocols for every service.' },
  { icon: Heart, title: 'Women-Focused', description: 'Designed by women, for women. A safe, comfortable space with female staff and private areas.' },
  { icon: Users, title: 'Expert Team', description: 'Certified makeup artists, hair stylists, and skin therapists with 5+ years experience each.' },
  { icon: Award, title: 'Premium Products', description: 'Only professional-grade brands — MAC, Bobbi Brown, Kérastase, Dermalogica, OPI, and more.' },
  { icon: Accessibility, title: 'Fully Accessible', description: 'Ground-floor studio with ramp access, wide doorways, and accessible washroom facilities.' },
  { icon: Wifi, title: 'Modern Amenities', description: 'WiFi, climate control, Bluetooth music, and charging stations throughout the studio.' },
];

export function Studio() {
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
        querySelectorAll(sectionRef.current, '.studio-card'),
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          ease: 'power3.out',
          stagger: 0.1,
          scrollTrigger: {
            trigger: querySelector(sectionRef.current, '.studio-grid'),
            start: 'top 85%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      gsap.fromTo(
        querySelectorAll(sectionRef.current, '.feature-card'),
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          ease: 'power3.out',
          stagger: 0.08,
          scrollTrigger: {
            trigger: querySelector(sectionRef.current, '.features-grid'),
            start: 'top 85%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="studio"
      className="section bg-surface"
      aria-labelledby="studio-title"
    >
      <div className="container-custom">
        <header className="section-header">
          <span className="section-tag">Our Space</span>
          <h2 id="studio-title" className="section-title">
            Inside DreamGirl Studio
          </h2>
          <p className="section-subtitle">
            A thoughtfully designed sanctuary in the heart of Mathura. Every corner
            crafted for comfort, hygiene, and the ultimate beauty experience.
          </p>
        </header>

        <div className="studio-grid mt-12 lg:mt-16 grid gap-6 lg:grid-cols-2 xl:grid-cols-3">
          {studioAreas.map((area, index) => (
            <article
              key={area.id}
              className={cn('studio-card card card-hover', index === 0 && 'lg:col-span-2 xl:col-span-2')}
            >
              <div className="relative aspect-video overflow-hidden bg-charcoal-100">
                <Image
                  src={area.image.src}
                  alt={area.image.alt}
                  width={area.image.width}
                  height={area.image.height}
                  fill
                  className="object-cover transition-transform duration-slower ease-out-expo group-hover:scale-102"
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  placeholder={area.image.placeholder ? 'blur' : 'empty'}
                  blurDataURL={area.image.placeholder || ''}
                />
              </div>
              <div className="p-6 space-y-4">
                <h3 className="text-heading-md text-text-primary">{area.name}</h3>
                <p className="text-body text-text-secondary">{area.description}</p>
                <ul className="space-y-2" role="list">
                  {area.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-2 text-body-sm text-text-secondary">
                      <span className="flex-shrink-0 w-4 h-4 rounded-full border border-primary/30 flex items-center justify-center text-primary">
                        <svg className="w-2.5 h-2.5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                          <path d="M20 6L9 17l-5-5" />
                        </svg>
                      </span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-16 lg:mt-24">
          <h3 className="text-heading-lg text-text-primary text-center mb-12">
            What Makes DreamGirl Different
          </h3>
          <div className="features-grid grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {studioFeatures.map((feature, index) => (
              <article
                key={index}
                className="feature-card card p-6 text-center"
              >
                <div className="w-14 h-14 mx-auto mb-4 rounded-xl bg-blush-100 flex items-center justify-center text-primary">
                  <feature.icon className="w-7 h-7" aria-hidden="true" />
                </div>
                <h4 className="text-heading-sm text-text-primary mb-2">{feature.title}</h4>
                <p className="text-body-sm text-text-secondary">{feature.description}</p>
              </article>
            ))}
          </div>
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
            Visit Our Studio
          </Button>
        </div>
      </div>
    </section>
  );
}