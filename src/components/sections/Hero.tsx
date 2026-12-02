'use client';

import { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Image from 'next/image';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/Button';
import { ArrowRight, Sparkles } from 'lucide-react';
import { querySelector } from '@/lib/animations';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

interface HeroProps {
  backgroundImage: {
    src: string;
    alt: string;
    width: number;
    height: number;
    placeholder?: string;
  };
}

export function Hero({ backgroundImage }: HeroProps) {
  const heroRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const scrollIndicatorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.fromTo(
        titleRef.current,
        { opacity: 0, y: 60 },
        { opacity: 1, y: 0, duration: 1, delay: 0.2 }
      )
        .fromTo(
          subtitleRef.current,
          { opacity: 0, y: 40 },
          { opacity: 1, y: 0, duration: 0.8 },
          '-=0.4'
        )
        .fromTo(
          ctaRef.current,
          { opacity: 0, y: 30 },
          { opacity: 1, y: 0, duration: 0.8 },
          '-=0.3'
        )
        .fromTo(
          scrollIndicatorRef.current,
          { opacity: 0 },
          { opacity: 1, duration: 0.6, delay: 0.5 },
          '-=0.2'
        );

      ScrollTrigger.create({
        trigger: heroRef.current,
        start: 'top top',
        end: 'bottom top',
        scrub: 1,
        onUpdate: (self) => {
          const progress = self.progress;
          const heroImage = querySelector(heroRef.current, '.hero-image');
          if (heroImage) {
            gsap.to(heroImage, {
              yPercent: progress * 30,
              ease: 'none',
              duration: 0.1,
            });
          }
        },
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  const handleScrollToServices = () => {
    const target = document.querySelector('#services');
    if (target) {
      const header = document.querySelector('header');
      const headerHeight = header?.offsetHeight || 80;
      const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - headerHeight;
      window.scrollTo({ top: targetPosition, behavior: 'smooth' });
    }
  };

  return (
    <section
      ref={heroRef}
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      aria-labelledby="hero-title"
    >
      <div className="absolute inset-0 hero-image">
        <Image
          src={backgroundImage.src}
          alt={backgroundImage.alt}
          width={backgroundImage.width}
          height={backgroundImage.height}
          fill
          priority
          className="object-cover"
          placeholder={backgroundImage.placeholder ? 'blur' : 'empty'}
          blurDataURL={backgroundImage.placeholder || ''}
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-charcoal-950/40 via-charcoal-950/20 to-charcoal-950/60" aria-hidden="true" />
      </div>

      <div className="relative z-10 container-custom px-5 py-20">
        <div className="max-w-4xl">
          <div className="flex items-center gap-3 mb-8" ref={ctaRef}>
            <span className="text-overline text-primary-foreground tracking-widest uppercase">
              Est. 2018 · Mathura, Uttar Pradesh
            </span>
          </div>

          <h1
            ref={titleRef}
            id="hero-title"
            className="text-display-xl font-display font-medium text-white tracking-tight text-balance leading-[1.05]"
          >
            Where Beauty Meets{' '}
            <span className="text-primary">Artistry</span>
          </h1>

          <p
            ref={subtitleRef}
            className="mt-8 text-body-lg text-ivory-100/90 max-w-2xl leading-relaxed"
          >
            DreamGirl Makeup Studio crafts bespoke bridal beauty experiences with
            natural elegance. From HD airbrush makeup to personalised hair rituals
            and skin treatments — every detail designed for your moment.
          </p>

          <div ref={ctaRef} className="mt-10 flex flex-col sm:flex-row gap-4">
            <Button
              variant="primary"
              size="lg"
              icon={<ArrowRight className="w-5 h-5" />}
              iconPosition="right"
              onClick={handleScrollToServices}
            >
              Explore Services
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="border-white text-white hover:bg-white/10 hover:border-white"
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
              Book Appointment
            </Button>
          </div>

          <div
            ref={scrollIndicatorRef}
            className="mt-16 flex items-center justify-center gap-2 text-overline text-white/60"
            onClick={handleScrollToServices}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => e.key === 'Enter' && handleScrollToServices()}
            aria-label="Scroll to services"
          >
            <Sparkles className="w-4 h-4" aria-hidden="true" />
            <span>Scroll to Discover</span>
            <svg className="w-4 h-4 animate-bounce" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}