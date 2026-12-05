'use client';

import { useRef, useEffect, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Image from 'next/image';
import { cn } from '@/lib/utils';
import { X, ChevronLeft, ChevronRight, Filter, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { querySelector, querySelectorAll } from '@/lib/animations';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

type GalleryCategory = 'all' | 'bridal' | 'engagement' | 'reception' | 'party' | 'hair' | 'skin' | 'nails' | 'transformations';

interface GalleryImage {
  id: string;
  src: string;
  alt: string;
  width: number;
  height: number;
  category: GalleryCategory;
  placeholder?: string;
}

const galleryImages: GalleryImage[] = [
  { id: '1', src: '/images/gallery/bridal-1.jpg', alt: 'Bridal makeup - natural look', width: 800, height: 1000, category: 'bridal' },
  { id: '2', src: '/images/gallery/bridal-2.jpg', alt: 'Bridal makeup - HD finish', width: 800, height: 1000, category: 'bridal' },
  { id: '3', src: '/images/gallery/bridal-3.jpg', alt: 'Bridal makeup - airbrush', width: 800, height: 1000, category: 'bridal' },
  { id: '4', src: '/images/gallery/engagement-1.jpg', alt: 'Engagement makeup - soft glam', width: 800, height: 1000, category: 'engagement' },
  { id: '5', src: '/images/gallery/engagement-2.jpg', alt: 'Engagement makeup - radiant', width: 800, height: 1000, category: 'engagement' },
  { id: '6', src: '/images/gallery/reception-1.jpg', alt: 'Reception makeup - bold eyes', width: 800, height: 1000, category: 'reception' },
  { id: '7', src: '/images/gallery/reception-2.jpg', alt: 'Reception makeup - dramatic', width: 800, height: 1000, category: 'reception' },
  { id: '8', src: '/images/gallery/party-1.jpg', alt: 'Party makeup - shimmer', width: 800, height: 1000, category: 'party' },
  { id: '9', src: '/images/gallery/hair-1.jpg', alt: 'Bridal hair updo with flowers', width: 800, height: 1000, category: 'hair' },
  { id: '10', src: '/images/gallery/hair-2.jpg', alt: 'Bridal hair braided crown', width: 800, height: 1000, category: 'hair' },
  { id: '11', src: '/images/gallery/hair-3.jpg', alt: 'Keratin smoothening result', width: 800, height: 1000, category: 'hair' },
  { id: '12', src: '/images/gallery/skin-1.jpg', alt: 'Hydrating facial treatment', width: 800, height: 1000, category: 'skin' },
  { id: '13', src: '/images/gallery/nails-1.jpg', alt: 'Bridal nail art with crystals', width: 800, height: 1000, category: 'nails' },
  { id: '14', src: '/images/gallery/nails-2.jpg', alt: 'Gel extensions elegant', width: 800, height: 1000, category: 'nails' },
  { id: '15', src: '/images/gallery/transformation-1.jpg', alt: 'Before/after bridal transformation', width: 800, height: 1000, category: 'transformations' },
  { id: '16', src: '/images/gallery/transformation-2.jpg', alt: 'Before/after skin transformation', width: 800, height: 1000, category: 'transformations' },
];

const categories: { value: GalleryCategory; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'bridal', label: 'Bridal' },
  { value: 'engagement', label: 'Engagement' },
  { value: 'reception', label: 'Reception' },
  { value: 'party', label: 'Party' },
  { value: 'hair', label: 'Hair' },
  { value: 'skin', label: 'Skin' },
  { value: 'nails', label: 'Nails' },
  { value: 'transformations', label: 'Transformations' },
];

export function Gallery() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>('all');
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);
  const [loadingImages, setLoadingImages] = useState<Set<string>>(new Set());

  const filteredImages = activeCategory === 'all'
    ? galleryImages
    : galleryImages.filter((img) => img.category === activeCategory);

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
        querySelector(sectionRef.current, '.gallery-filters'),
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          ease: 'power3.out',
          delay: 0.2,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      gsap.fromTo(
        querySelectorAll(sectionRef.current, '.gallery-item'),
        { opacity: 0, y: 40, scale: 0.95 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.6,
          ease: 'power3.out',
          stagger: 0.05,
          scrollTrigger: {
            trigger: querySelector(sectionRef.current, '.gallery-grid'),
            start: 'top 85%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [activeCategory]);

  const handleImageLoad = (id: string) => {
    setLoadingImages((prev) => {
      const next = new Set(prev);
      next.delete(id);
      return next;
    });
  };

  const openLightbox = (index: number) => {
    setLightboxIndex(index);
    setLightboxOpen(true);
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = () => {
    setLightboxOpen(false);
    document.body.style.overflow = '';
  };

  const navigateLightbox = (direction: 'prev' | 'next') => {
    setLightboxIndex((prev) =>
      direction === 'prev'
        ? (prev - 1 + filteredImages.length) % filteredImages.length
        : (prev + 1) % filteredImages.length
    );
  };

  const handleReactKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (!lightboxOpen) return;
    if (['Escape', 'ArrowLeft', 'ArrowRight'].includes(e.key)) e.preventDefault();
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') navigateLightbox('prev');
    if (e.key === 'ArrowRight') navigateLightbox('next');
  };

  useEffect(() => {
    if (!lightboxOpen) return;
    const count = filteredImages.length;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.defaultPrevented) return;
      if (event.key === 'Escape') {
        setLightboxOpen(false);
        document.body.style.overflow = '';
      }
      if (count && (event.key === 'ArrowLeft' || event.key === 'ArrowRight')) {
        const delta = event.key === 'ArrowLeft' ? -1 : 1;
        setLightboxIndex((current) => (current + delta + count) % count);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxOpen, filteredImages.length]);

  return (
    <section
      ref={sectionRef}
      id="gallery"
      className="section bg-background"
      aria-labelledby="gallery-title"
    >
      <div className="container-custom">
        <header className="section-header">
          <span className="section-tag">Our Work</span>
          <h2 id="gallery-title" className="section-title">
            Bridal Gallery & Transformations
          </h2>
          <p className="section-subtitle">
            Authentic work from our studio — every image a real bride, a real transformation.
            No stock photography, only genuine DreamGirl clients.
          </p>
        </header>

        <div className="gallery-filters mt-10 lg:mt-14 flex flex-wrap items-center justify-center gap-3" role="group" aria-label="Filter gallery by category">
          {categories.map((cat) => (
            <button
              key={cat.value}
              onClick={() => setActiveCategory(cat.value)}
              className={cn(
                'px-5 py-2 text-caption font-medium uppercase tracking-wider rounded-full transition-all duration-fast',
                activeCategory === cat.value
                  ? 'bg-primary text-primary-foreground shadow-soft'
                  : 'bg-surface-elevated text-text-secondary hover:text-primary hover:bg-blush-50 border border-border-light'
              )}
              aria-pressed={activeCategory === cat.value}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <div
          className="gallery-grid mt-10 lg:mt-12 grid gap-4"
          role="list"
          aria-label="Bridal gallery images"
        >
          {filteredImages.map((image, index) => (
            <article
              key={image.id}
              className={cn(
                'gallery-item group relative overflow-hidden rounded-xl bg-charcoal-100 cursor-pointer',
                index === 0 && 'lg:col-span-2 lg:row-span-2',
                index === 5 && 'lg:col-span-2'
              )}
              onClick={() => openLightbox(index)}
              onKeyDown={(e) => e.key === 'Enter' && openLightbox(index)}
              tabIndex={0}
              role="listitem"
              aria-label={`View ${image.alt} in gallery`}
            >
              <div className="relative aspect-[4/5] lg:aspect-[3/4] overflow-hidden">
                {loadingImages.has(image.id) && (
                  <div className="absolute inset-0 skeleton-shimmer" aria-hidden="true" />
                )}
                <Image
                  src={image.src}
                  alt={image.alt}
                  width={image.width}
                  height={image.height}
                  fill
                  className={cn(
                    'object-cover transition-transform duration-slower ease-out-expo group-hover:scale-105',
                    !loadingImages.has(image.id) && 'opacity-100'
                  )}
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, (max-width: 1440px) 33vw, 25vw"
                  placeholder={image.placeholder ? 'blur' : 'empty'}
                  blurDataURL={image.placeholder || ''}
                  onLoad={() => handleImageLoad(image.id)}
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-slow flex flex-col justify-end p-6">
                <span className="text-overline text-primary mb-1">{image.category}</span>
                <h3 className="text-heading-sm text-white">{image.alt}</h3>
              </div>
            </article>
          ))}
        </div>

        {filteredImages.length === 0 && (
          <div className="mt-16 text-center py-16">
            <Filter className="w-12 h-12 mx-auto text-charcoal-300 mb-4" aria-hidden="true" />
            <p className="text-body-lg text-text-secondary">No images in this category yet.</p>
          </div>
        )}
      </div>

      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="lightbox-overlay"
            onClick={closeLightbox}
            onKeyDown={handleReactKeyDown}
            role="dialog"
            aria-modal="true"
            aria-label="Image gallery lightbox"
          >
            <motion.button
              onClick={(e) => { e.stopPropagation(); navigateLightbox('prev'); }}
              className="lightbox-nav lightbox-prev"
              aria-label="Previous image"
              disabled={filteredImages.length <= 1}
              whileTap={{ scale: 0.95 }}
            >
              <ChevronLeft className="w-8 h-8" aria-hidden="true" />
            </motion.button>

            <motion.div
              key={lightboxIndex}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="lightbox-content"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={filteredImages[lightboxIndex].src}
                alt={filteredImages[lightboxIndex].alt}
                width={filteredImages[lightboxIndex].width}
                height={filteredImages[lightboxIndex].height}
                className="lightbox-image"
                placeholder="blur"
                blurDataURL={filteredImages[lightboxIndex].placeholder || ''}
              />
            </motion.div>

            <motion.button
              onClick={(e) => { e.stopPropagation(); navigateLightbox('next'); }}
              className="lightbox-nav lightbox-next"
              aria-label="Next image"
              disabled={filteredImages.length <= 1}
              whileTap={{ scale: 0.95 }}
            >
              <ChevronRight className="w-8 h-8" aria-hidden="true" />
            </motion.button>

            <motion.button
              onClick={closeLightbox}
              className="lightbox-close"
              aria-label="Close lightbox"
              whileTap={{ scale: 0.9, rotate: 90 }}
            >
              <X className="w-6 h-6" aria-hidden="true" />
            </motion.button>

            <div className="lightbox-counter" aria-live="polite">
              {lightboxIndex + 1} / {filteredImages.length}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}