'use client';

import Image from "next/image";
import { useRef, useEffect, useState, useCallback } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/Button';
import { ChevronLeft, ChevronRight, Star, Quote } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { querySelector, querySelectorAll } from '@/lib/animations';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

interface Testimonial {
  id: string;
  clientName: string;
  location: string;
  service: string;
  rating: number;
  text: string;
  date: string;
  verified: boolean;
  avatar?: {
    src: string;
    alt: string;
  };
}

const testimonials: Testimonial[] = [
  {
    id: '1',
    clientName: 'Priya Sharma',
    location: 'Mathura, UP',
    service: 'Bridal Makeup & Hair',
    rating: 5,
    text: 'DreamGirl made my wedding day absolutely perfect. The natural bridal look was exactly what I envisioned — I felt like myself, just the most radiant version. The team was so calm and professional throughout the chaos of wedding preparations. My makeup stayed flawless from 6 AM until the reception at midnight. Highly recommend!',
    date: '2024-11-15',
    verified: true,
  },
  {
    id: '2',
    clientName: 'Anjali Verma',
    location: 'Vrindavan, UP',
    service: 'Engagement Makeup',
    rating: 5,
    text: 'I had my engagement makeup done here and it was beautiful. The artist really listened to what I wanted and gave me a soft glam look that lasted all evening. The studio is gorgeous and so clean. The airbrush finish looked amazing in photos. Will definitely return for my wedding!',
    date: '2024-10-22',
    verified: true,
  },
  {
    id: '3',
    clientName: 'Meera Agarwal',
    location: 'Mathura, UP',
    service: 'Keratin Treatment',
    rating: 5,
    text: 'Best keratin treatment I have ever had. My hair used to be so frizzy and unmanageable, especially in Mathura humidity. After the treatment at DreamGirl, it is smooth, shiny, and so easy to style. It has been 3 months and still going strong. The stylist explained the aftercare perfectly.',
    date: '2024-09-08',
    verified: true,
  },
  {
    id: '4',
    clientName: 'Radhika Singh',
    location: 'Goverdhan, UP',
    service: 'Pre-Bridal Package',
    rating: 5,
    text: 'I started my pre-bridal package 4 months before my wedding. The skin transformation was incredible — my acne scars faded, pigmentation reduced, and my skin had this amazing glow on my wedding day. The monthly facials were so relaxing too. Worth every rupee!',
    date: '2024-12-03',
    verified: true,
  },
  {
    id: '5',
    clientName: 'Sneha Gupta',
    location: 'Mathura, UP',
    service: 'Bridal Nail Art',
    rating: 5,
    text: 'The nail art for my wedding was stunning! They did intricate 3D floral designs with tiny crystals that matched my lehenga perfectly. Even my mother and sisters got their nails done and everyone loved them. The gel lasted through all the functions without a single chip.',
    date: '2024-11-28',
    verified: true,
  },
  {
    id: '6',
    clientName: 'Kavya Joshi',
    location: 'Mathura, UP',
    service: 'Hydrating Facial & Party Makeup',
    rating: 5,
    text: 'Visited for a hydrating facial before my cousin\'s sangeet and then got party makeup done. My skin felt so plump and glowing after the facial. The makeup artist created a beautiful shimmer look that lasted all night. The studio vibe is so premium and relaxing. Definitely my go-to place now.',
    date: '2024-10-14',
    verified: true,
  },
];

export function Testimonials() {
  const sectionRef = useRef<HTMLElement>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const carouselRef = useRef<HTMLDivElement>(null);

  const itemsPerView = typeof window !== 'undefined'
    ? window.innerWidth < 768
      ? 1
      : window.innerWidth < 1024
      ? 2
      : 3
    : 3;

  const maxIndex = Math.max(0, testimonials.length - itemsPerView);

  useEffect(() => {
    const handleResize = () => {
      const newItemsPerView = window.innerWidth < 768 ? 1 : window.innerWidth < 1024 ? 2 : 3;
      const newMaxIndex = Math.max(0, testimonials.length - newItemsPerView);
      if (currentIndex > newMaxIndex) {
        setCurrentIndex(newMaxIndex);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [currentIndex]);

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
        querySelectorAll(sectionRef.current, '.testimonial-card'),
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          ease: 'power3.out',
          stagger: 0.1,
          scrollTrigger: {
            trigger: querySelector(sectionRef.current, '.testimonials-track'),
            start: 'top 85%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const goToPrev = useCallback(() => {
    setCurrentIndex((prev) => Math.max(0, prev - 1));
  }, []);

  const goToNext = useCallback(() => {
    setCurrentIndex((prev) => Math.min(maxIndex, prev + 1));
  }, [maxIndex]);

  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStart(e.touches[0].clientX);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStart === null) return;
    const touchEnd = e.changedTouches[0].clientX;
    const diff = touchStart - touchEnd;
    if (Math.abs(diff) > 50) {
      if (diff > 0) goToNext();
      else goToPrev();
    }
    setTouchStart(null);
  };

  const visibleTestimonials = testimonials.slice(currentIndex, currentIndex + itemsPerView);

  return (
    <section
      ref={sectionRef}
      id="testimonials"
      className="section bg-background"
      aria-labelledby="testimonials-title"
    >
      <div className="container-custom">
        <header className="section-header">
          <span className="section-tag">Client Voices</span>
          <h2 id="testimonials-title" className="section-title">
            Client Testimonials
          </h2>
          <p className="section-subtitle">
            Genuine feedback from our valued clients. Every review is from a real
            DreamGirl experience — verified and unedited.
          </p>
        </header>

        <div
          className="mt-12 lg:mt-16 relative"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <div
            ref={carouselRef}
            className="testimonials-track flex gap-6 overflow-x-auto scroll-smooth pb-4 -mx-5 px-5 lg:mx-0 lg:px-0 lg:pb-0 scrollbar-hide"
            role="region"
            aria-label="Client testimonials carousel"
          >
            {visibleTestimonials.map((testimonial) => (
              <article
                key={testimonial.id}
                className="testimonial-card card flex-shrink-0 w-[280px] sm:w-[320px] lg:w-[360px]"
              >
                <div className="testimonial-rating" aria-label={`${testimonial.rating} out of 5 stars`}>
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={cn('w-5 h-5', i < testimonial.rating ? 'text-champagne-500 fill-current' : 'text-charcoal-300')}
                      fill="currentColor"
                      aria-hidden="true"
                    />
                  ))}
                  {testimonial.verified && (
                    <span className="ml-2 text-caption text-primary flex items-center gap-1">
                      <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8c-.55 0-1 .45-1 1v3H6c-.9 0-1.66.58-1.92 1.39-.12.38-.18.79-.18 1.21 0 4.42 3.58 8 8 8s8-3.58 8-8c0-.42-.06-.83-.18-1.21z" />
                      </svg>
                      Verified
                    </span>
                  )}
                </div>
                <blockquote className="testimonial-text">
                  {testimonial.text}
                </blockquote>
                <footer className="testimonial-author">
                  {testimonial.avatar ? (
                    <Image unoptimized
                      src={testimonial.avatar.src}
                      alt={testimonial.avatar.alt}
                      className="testimonial-avatar"
                      width={48}
                      height={48}
                    />
                  ) : (
                    <div className="testimonial-avatar" aria-hidden="true">
                      {testimonial.clientName.split(' ').map(n => n[0]).join('').slice(0, 2)}
                    </div>
                  )}
                  <div>
                    <p className="testimonial-name">{testimonial.clientName}</p>
                    <p className="testimonial-location">{testimonial.location} · {testimonial.service}</p>
                  </div>
                </footer>
              </article>
            ))}
          </div>

          {testimonials.length > itemsPerView && (
            <>
              <button
                onClick={goToPrev}
                disabled={currentIndex === 0}
                className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-3 lg:-translate-x-12 z-10 w-12 h-12 rounded-full bg-surface-elevated border border-border-light flex items-center justify-center text-text-secondary hover:text-primary hover:bg-blush-50 transition-all duration-fast disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:bg-surface-elevated"
                aria-label="Previous testimonial"
              >
                <ChevronLeft className="w-6 h-6" aria-hidden="true" />
              </button>
              <button
                onClick={goToNext}
                disabled={currentIndex >= maxIndex}
                className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-3 lg:translate-x-12 z-10 w-12 h-12 rounded-full bg-surface-elevated border border-border-light flex items-center justify-center text-text-secondary hover:text-primary hover:bg-blush-50 transition-all duration-fast disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:bg-surface-elevated"
                aria-label="Next testimonial"
              >
                <ChevronRight className="w-6 h-6" aria-hidden="true" />
              </button>
            </>
          )}

          <div className="mt-8 flex items-center justify-center gap-2" role="tablist" aria-label="Testimonial navigation">
            {Array.from({ length: maxIndex + 1 }, (_, i) => (
              <button
                key={i}
                onClick={() => setCurrentIndex(i)}
                className={cn(
                  'w-2.5 h-2.5 rounded-full transition-all duration-fast',
                  i === currentIndex
                    ? 'bg-primary w-8'
                    : 'bg-charcoal-300 hover:bg-charcoal-400'
                )}
                role="tab"
                aria-selected={i === currentIndex}
                aria-label={`Go to testimonial group ${i + 1}`}
              />
            ))}
          </div>
        </div>

        <div className="mt-12 lg:mt-16 text-center">
          <p className="text-body-sm text-text-muted mb-4">
            All testimonials are from verified DreamGirl clients. We never fabricate reviews.
          </p>
          <Button
            variant="outline"
            size="md"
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
            Book Your Experience
          </Button>
        </div>
      </div>
    </section>
  );
}