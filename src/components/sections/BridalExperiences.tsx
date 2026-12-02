'use client';

import { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Image from 'next/image';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/Button';
import { ArrowRight, Sparkles, Crown, Zap, Heart, Flower2 } from 'lucide-react';
import { querySelector, querySelectorAll } from '@/lib/animations';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

interface BridalExperience {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  features: string[];
  image: {
    src: string;
    alt: string;
    width: number;
    height: number;
    placeholder?: string;
  };
  icon: React.ReactNode;
  reverse?: boolean;
}

const bridalExperiences: BridalExperience[] = [
  {
    id: 'natural-bridal',
    title: 'Natural Bridal Makeup',
    subtitle: 'Timeless elegance for your special day',
    description:
      'Our signature natural bridal look enhances your features with a luminous, skin-like finish. Using premium HD foundations and light-reflecting pigments, we create a radiant complexion that photographs beautifully while feeling weightless. Perfect for the bride who wants to look like the best version of herself.',
    features: [
      'Skin-prep with hydrating primer',
      'HD foundation with buildable coverage',
      'Soft contouring & highlighting',
      'Natural brow definition',
      'Neutral eye palette with subtle shimmer',
      'Long-wear lip stain in your shade',
      'Setting spray for 12+ hour hold',
    ],
    image: {
      src: '/images/bridal/natural-bridal.jpg',
      alt: 'Bride with natural makeup looking radiant',
      width: 800,
      height: 1000,
    },
    icon: <Heart className="w-6 h-6" />,
  },
  {
    id: 'hd-bridal',
    title: 'HD Bridal Makeup',
    subtitle: 'Camera-ready perfection in every frame',
    description:
      'Designed for high-definition photography and videography, our HD bridal makeup uses micro-fine pigments that diffuse light for a flawless, pore-less appearance on camera. The formula withstands tears, humidity, and long hours while maintaining a fresh, natural look in person.',
    features: [
      'Colour-correcting base layer',
      'Micro-fine HD foundation',
      'Precision concealing',
      'Waterproof eye makeup',
      'Smudge-proof liner & mascara',
      'Transfer-resistant lip colour',
      'HD setting powder & spray',
    ],
    image: {
      src: '/images/bridal/hd-bridal.jpg',
      alt: 'Bride with HD makeup close up',
      width: 800,
      height: 1000,
    },
    icon: <Zap className="w-6 h-6" />,
    reverse: true,
  },
  {
    id: 'airbrush-bridal',
    title: 'Airbrush Bridal Makeup',
    subtitle: 'Feather-light, flawless finish',
    description:
      'Our airbrush technique delivers an ultra-fine mist of foundation for seamless, buildable coverage that feels like a second skin. The lightweight formula is water-resistant, transfer-proof, and provides a natural matte-satin finish that lasts 16+ hours. Ideal for humid conditions and long wedding days.',
    features: [
      'Silicone-based airbrush foundation',
      'Custom-blended shade matching',
      'Layerable sheer-to-full coverage',
      'Water & sweat resistant',
      'No touch-ups needed',
      'Hygienic application',
      'Suitable for sensitive skin',
    ],
    image: {
      src: '/images/bridal/airbrush-bridal.jpg',
      alt: 'Bride with airbrush makeup application',
      width: 800,
      height: 1000,
    },
    icon: <Sparkles className="w-6 h-6" />,
  },
  {
    id: 'engagement-reception',
    title: 'Engagement & Reception Looks',
    subtitle: 'Distinct looks for every celebration',
    description:
      'Each wedding event deserves its own beauty story. We design complementary yet distinct looks for your engagement, sangeet, mehendi, and reception — from soft romantic glam to bold evening drama. Each look is planned during your consultation to ensure a cohesive beauty journey.',
    features: [
      'Engagement: Soft glam with luminous skin',
      'Mehendi: Waterproof, vibrant colours',
      'Sangeet: Bold eyes, long-wear formula',
      'Reception: Dramatic contour & bold lip',
      'Quick change kit between events',
      'Touch-up service available',
      'Coordinated with outfits & jewellery',
    ],
    image: {
      src: '/images/bridal/engagement-reception.jpg',
      alt: 'Bride with reception makeup',
      width: 800,
      height: 1000,
    },
    icon: <Crown className="w-6 h-6" />,
    reverse: true,
  },
  {
    id: 'bridal-hair',
    title: 'Bridal Hair Styling',
    subtitle: 'Updos, braids & romantic waves',
    description:
      'From classic chignons to intricate braided crowns, our bridal hair stylists create looks that complement your dress, veil, and personal style. Using professional-grade products and techniques, we ensure your hairstyle holds flawlessly through every ritual, dance, and emotional moment.',
    features: [
      'Bridal hair trial included',
      'Fresh flower & accessory integration',
      'Veil & dupatta pinning expertise',
      'Weather-resistant styling',
      'Hair extension blending',
      'Emergency touch-up kit',
      'Mother & bridesmaid styling available',
    ],
    image: {
      src: '/images/bridal/bridal-hair.jpg',
      alt: 'Bridal hair updo with flowers',
      width: 800,
      height: 1000,
    },
    icon: <Flower2 className="w-6 h-6" />,
  },
  {
    id: 'saree-draping',
    title: 'Saree & Dupatta Draping',
    subtitle: 'Perfect draping for every silhouette',
    description:
      'The art of draping transforms your ensemble. Our experts specialise in regional and contemporary draping styles — from the classic Nivi to Gujarati seedha pallu, Bengali atpoure, and modern pre-stitched styles. We ensure comfort, security, and elegance throughout your ceremonies.',
    features: [
      'Multiple regional draping styles',
      'Pre-stitched saree options',
      'Dupatta styling for lehengas',
      'Secure pinning for all-day hold',
      'Quick-change assistance',
      'Fabric-specific techniques',
      'Comfort & movement optimised',
    ],
    image: {
      src: '/images/bridal/saree-draping.jpg',
      alt: 'Saree draping demonstration',
      width: 800,
      height: 1000,
    },
    icon: <Flower2 className="w-6 h-6" />,
    reverse: true,
  },
];

export function BridalExperiences() {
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

      bridalExperiences.forEach((_, index) => {
        const item = querySelector(sectionRef.current, `[data-bridal="${index}"]`);
        if (item) {
          gsap.fromTo(
            item,
            { opacity: 0, y: 60 },
            {
              opacity: 1,
              y: 0,
              duration: 0.8,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: item,
                start: 'top 85%',
                toggleActions: 'play none none reverse',
              },
            }
          );
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="bridal"
      className="section bg-background"
      aria-labelledby="bridal-title"
    >
      <div className="container-custom">
        <header className="section-header">
          <span className="section-tag">Bridal Collection</span>
          <h2 id="bridal-title" className="section-title">
            Bridal Experiences
          </h2>
          <p className="section-subtitle">
            Curated bridal beauty journeys designed for the modern Indian bride.
            From natural luminescence to HD perfection — every look crafted with artistry.
          </p>
        </header>

        <div className="mt-16 lg:mt-24 space-y-20 lg:space-y-28">
          {bridalExperiences.map((experience, index) => (
            <article
              key={experience.id}
              data-bridal={index}
              className={cn(
                'grid lg:grid-cols-2 gap-12 lg:gap-16 items-center',
                experience.reverse && 'lg:grid-flow-dense'
              )}
            >
              <div className={cn('relative aspect-[4/5] overflow-hidden rounded-xl bg-charcoal-100', experience.reverse && 'lg:col-start-2')}>
                <Image
                  src={experience.image.src}
                  alt={experience.image.alt}
                  width={experience.image.width}
                  height={experience.image.height}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  placeholder={experience.image.placeholder ? 'blur' : 'empty'}
                  blurDataURL={experience.image.placeholder || ''}
                />
              </div>

              <div className={cn('space-y-6', experience.reverse && 'lg:col-start-1')}>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-blush-100 flex items-center justify-center text-primary">
                    {experience.icon}
                  </div>
                  <div>
                    <span className="text-overline text-primary">{experience.subtitle}</span>
                    <h3 className="text-heading-lg text-text-primary mt-1">{experience.title}</h3>
                  </div>
                </div>

                <p className="text-body-lg text-text-secondary leading-relaxed">
                  {experience.description}
                </p>

                <ul className="space-y-3" role="list">
                  {experience.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-3 text-body text-text-secondary">
                      <span className="flex-shrink-0 w-5 h-5 rounded-full border border-primary/30 flex items-center justify-center text-primary mt-0.5">
                        <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                          <path d="M20 6L9 17l-5-5" />
                        </svg>
                      </span>
                      {feature}
                    </li>
                  ))}
                </ul>

                <Button
                  variant="outline"
                  size="md"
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
                  Enquire About This Look
                </Button>
              </div>
            </article>
          ))}

          <div className="mt-8 lg:mt-16 p-8 lg:p-12 rounded-xl bg-surface border border-border-light text-center">
            <h3 className="text-heading-lg text-text-primary mb-4">
              Personalised Consultations & Custom Packages
            </h3>
            <p className="text-body-lg text-text-secondary max-w-2xl mx-auto mb-8">
              Every bride is unique. Book a personalised consultation to design your
              complete bridal beauty journey — from pre-bridal skin prep to your
              wedding day look and touch-ups. Custom packages available for
              multi-event celebrations.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                variant="primary"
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
                Book Consultation
              </Button>
              <Button
                variant="whatsapp"
                size="lg"
                onClick={() => window.open('https://wa.me/91XXXXXXXXXX', '_blank')}
              >
                WhatsApp Enquiry
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}