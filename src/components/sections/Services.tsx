'use client';

import { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Image from 'next/image';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/Button';
import { ArrowRight } from 'lucide-react';
import { querySelector, querySelectorAll } from '@/lib/animations';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

interface ServiceCategory {
  id: string;
  name: string;
  slug: string;
  description: string;
  image: {
    src: string;
    alt: string;
    width: number;
    height: number;
    placeholder?: string;
  };
  serviceCount: number;
}

const serviceCategories: ServiceCategory[] = [
  {
    id: 'bridal-makeup',
    name: 'Bridal Makeup',
    slug: 'bridal-makeup',
    description: 'Natural, HD & airbrush bridal looks tailored to your style',
    image: {
      src: '/images/services/bridal-makeup.jpg',
      alt: 'Bridal makeup artist applying natural bridal look',
      width: 600,
      height: 750,
    },
    serviceCount: 4,
  },
  {
    id: 'engagement-makeup',
    name: 'Engagement Makeup',
    slug: 'engagement-makeup',
    description: 'Radiant looks for your engagement ceremony',
    image: {
      src: '/images/services/engagement-makeup.jpg',
      alt: 'Engagement makeup with soft glam look',
      width: 600,
      height: 750,
    },
    serviceCount: 2,
  },
  {
    id: 'reception-makeup',
    name: 'Reception Makeup',
    slug: 'reception-makeup',
    description: 'Glamorous evening reception makeup',
    image: {
      src: '/images/services/reception-makeup.jpg',
      alt: 'Reception makeup with bold eyes and lips',
      width: 600,
      height: 750,
    },
    serviceCount: 2,
  },
  {
    id: 'party-makeup',
    name: 'Party Makeup',
    slug: 'party-makeup',
    description: 'Event-ready makeup for celebrations & parties',
    image: {
      src: '/images/services/party-makeup.jpg',
      alt: 'Party makeup with shimmer eyeshadow',
      width: 600,
      height: 750,
    },
    serviceCount: 3,
  },
  {
    id: 'hair-styling',
    name: 'Hair Styling',
    slug: 'hair-styling',
    description: 'Bridal updos, curls, braids & contemporary styles',
    image: {
      src: '/images/services/hair-styling.jpg',
      alt: 'Bridal hair styling with elegant updo',
      width: 600,
      height: 750,
    },
    serviceCount: 4,
  },
  {
    id: 'hair-spa',
    name: 'Hair Spa',
    slug: 'hair-spa',
    description: 'Deep conditioning, keratin & repair treatments',
    image: {
      src: '/images/services/hair-spa.jpg',
      alt: 'Hair spa treatment in progress',
      width: 600,
      height: 750,
    },
    serviceCount: 3,
  },
  {
    id: 'skin-rituals',
    name: 'Skin Rituals',
    slug: 'skin-rituals',
    description: 'Customised facials, hydration & pre-bridal prep',
    image: {
      src: '/images/services/skin-rituals.jpg',
      alt: 'Luxury facial treatment',
      width: 600,
      height: 750,
    },
    serviceCount: 4,
  },
  {
    id: 'pre-bridal-packages',
    name: 'Pre-Bridal Packages',
    slug: 'pre-bridal-packages',
    description: 'Complete beauty regimens starting 3-6 months prior',
    image: {
      src: '/images/services/pre-bridal.jpg',
      alt: 'Pre-bridal skincare routine',
      width: 600,
      height: 750,
    },
    serviceCount: 3,
  },
  {
    id: 'nail-extensions',
    name: 'Nail Extensions',
    slug: 'nail-extensions',
    description: 'Gel, acrylic & polygel extensions with nail art',
    image: {
      src: '/images/services/nail-extensions.jpg',
      alt: 'Nail extensions with elegant design',
      width: 600,
      height: 750,
    },
    serviceCount: 3,
  },
  {
    id: 'nail-art',
    name: 'Nail Art',
    slug: 'nail-art',
    description: 'Hand-painted designs, 3D art & bridal nail styling',
    image: {
      src: '/images/services/nail-art.jpg',
      alt: 'Intricate bridal nail art',
      width: 600,
      height: 750,
    },
    serviceCount: 4,
  },
];

export function Services() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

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

      const cards = querySelectorAll(cardsRef.current, ':scope > *');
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
            trigger: cardsRef.current,
            start: 'top 85%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleCategoryClick = (slug: string) => {
    const target = document.querySelector(`#${slug}`) || document.querySelector('#popular-services');
    if (target) {
      const header = document.querySelector('header');
      const headerHeight = header?.offsetHeight || 80;
      const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - headerHeight;
      window.scrollTo({ top: targetPosition, behavior: 'smooth' });
    }
  };

  return (
    <section
      ref={sectionRef}
      id="services"
      className="section bg-background"
      aria-labelledby="services-title"
    >
      <div className="container-custom">
        <header className="section-header">
          <span className="section-tag">Our Expertise</span>
          <h2 id="services-title" className="section-title">
            Explore Our Services
          </h2>
          <p className="section-subtitle">
            A curated collection of premium beauty and bridal services,
            each delivered with artistic precision and personalised care.
          </p>
        </header>

        <div
          ref={cardsRef}
          className="mt-12 lg:mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
          role="list"
          aria-label="Service categories"
        >
          {serviceCategories.map((category, index) => (
            <article
              key={category.id}
              className="group relative aspect-[4/5] overflow-hidden rounded-xl bg-charcoal-100 cursor-pointer"
              onClick={() => handleCategoryClick(category.slug)}
              onKeyDown={(e) => e.key === 'Enter' && handleCategoryClick(category.slug)}
              tabIndex={0}
              role="listitem"
              aria-label={`${category.name}, ${category.serviceCount} services`}
            >
              <Image
                src={category.image.src}
                alt={category.image.alt}
                width={category.image.width}
                height={category.image.height}
                fill
                className="object-cover transition-transform duration-slower ease-out-expo group-hover:scale-105"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                placeholder={category.image.placeholder ? 'blur' : 'empty'}
                blurDataURL={category.image.placeholder || ''}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950/90 via-charcoal-950/20 to-transparent" aria-hidden="true" />
              <div className="absolute inset-0 p-6 flex flex-col justify-end">
                <span className="text-overline text-primary mb-2">{category.serviceCount} Services</span>
                <h3 className="text-heading-md text-white mb-2">{category.name}</h3>
                <p className="text-body-sm text-ivory-100/80 mb-4 line-clamp-2">{category.description}</p>
                <Button
                  variant="ghost"
                  size="sm"
                  className="w-fit text-white hover:text-primary hover:bg-white/10"
                  icon={<ArrowRight className="w-4 h-4" />}
                  iconPosition="right"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleCategoryClick(category.slug);
                  }}
                >
                  View Services
                </Button>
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
              const target = document.querySelector('#popular-services');
              if (target) {
                const header = document.querySelector('header');
                const headerHeight = header?.offsetHeight || 80;
                const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - headerHeight;
                window.scrollTo({ top: targetPosition, behavior: 'smooth' });
              }
            }}
          >
            View All Popular Services
          </Button>
        </div>
      </div>
    </section>
  );
}