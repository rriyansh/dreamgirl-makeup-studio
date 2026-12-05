'use client';

import { useEffect, useRef, useCallback, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export function useGSAP(callback: (ctx: gsap.Context) => void, dependencies: unknown[] = []) {
  const ctx = useRef<gsap.Context | null>(null);

  useEffect(() => {
    ctx.current = gsap.context(() => {
      callback(ctx.current!);
    });

    return () => {
      ctx.current?.revert();
    };
    // The caller supplies the dependency contract, like GSAP's context hook.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, dependencies);

  return ctx;
}

export function useScrollTrigger(
  trigger: string | Element,
  animation: (self: ScrollTrigger) => void,
  options: ScrollTrigger.Vars = {}
) {
  const triggerRef = useRef<Element | null>(null);

  useEffect(() => {
    const triggerEl = typeof trigger === 'string' ? document.querySelector(trigger) : trigger;
    if (!triggerEl) return;

    triggerRef.current = triggerEl;

    const st = ScrollTrigger.create({
      trigger: triggerEl,
      ...options,
      animation: gsap.timeline({ paused: true }).call(() => animation(st)),
    });

    return () => st.kill();
  }, [trigger, options, animation]);

  return triggerRef;
}

export function useTextReveal(
  elementRef: React.RefObject<HTMLElement>,
  options: {
    type?: 'words' | 'lines' | 'chars';
    delay?: number;
    stagger?: number;
    duration?: number;
    ease?: string;
    trigger?: string | Element;
    start?: string;
  } = {}
) {
  const { type = 'lines', delay = 0, stagger = 0.05, duration = 0.8, ease = 'power3.out', trigger, start = 'top 85%' } = options;

  useEffect(() => {
    const el = elementRef.current;
    if (!el) return;

    let splitText: string[] = [];
    const originalText = el.textContent || '';

    if (type === 'lines') {
      splitText = originalText.split('\n').filter(Boolean);
      if (splitText.length === 1) {
        splitText = originalText.split('. ').filter(Boolean);
      }
    } else if (type === 'words') {
      splitText = originalText.split(' ').filter(Boolean);
    } else {
      splitText = originalText.split('');
    }

    if (splitText.length === 0) return;

    el.innerHTML = splitText
      .map((text) => `<span style="display: inline-block; overflow: hidden; opacity: 0;">${text}</span>`)
      .join(type === 'words' ? ' ' : type === 'lines' ? '<br>' : '');

    const spans = el.querySelectorAll('span');

    const ctx = gsap.context(() => {
      gsap.to(spans, {
        opacity: 1,
        y: 0,
        duration,
        ease,
        stagger,
        delay,
        scrollTrigger: {
          trigger: trigger || el,
          start,
          toggleActions: 'play none none reverse',
        },
      });
    });

    return () => ctx.revert();
  }, [elementRef, type, delay, stagger, duration, ease, trigger, start]);
}

export function useStaggerReveal(
  containerRef: React.RefObject<HTMLElement>,
  selector: string,
  options: {
    delay?: number;
    stagger?: number;
    duration?: number;
    ease?: string;
    y?: number;
    x?: number;
    scale?: number;
    trigger?: string | Element;
    start?: string;
  } = {}
) {
  const { delay = 0, stagger = 0.1, duration = 0.6, ease = 'power3.out', y = 30, x = 0, scale = 1, trigger, start = 'top 85%' } = options;

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const items = container.querySelectorAll(selector);
    if (items.length === 0) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        items,
        { opacity: 0, y, x, scale },
        {
          opacity: 1,
          y: 0,
          x: 0,
          scale: 1,
          duration,
          ease,
          stagger,
          delay,
          scrollTrigger: {
            trigger: trigger || container,
            start,
            toggleActions: 'play none none reverse',
          },
        }
      );
    });

    return () => ctx.revert();
  }, [containerRef, selector, delay, stagger, duration, ease, y, x, scale, trigger, start]);
}

export function useImageReveal(
  imageRef: React.RefObject<HTMLImageElement>,
  options: {
    delay?: number;
    duration?: number;
    ease?: string;
    scale?: number;
    trigger?: string | Element;
    start?: string;
  } = {}
) {
  const { delay = 0, duration = 1.2, ease = 'power3.out', scale = 1.15, trigger, start = 'top 85%' } = options;

  useEffect(() => {
    const img = imageRef.current;
    if (!img) return;

    const wrapper = img.parentElement;
    if (!wrapper) return;

    wrapper.style.overflow = 'hidden';

    const ctx = gsap.context(() => {
      gsap.fromTo(
        img,
        { scale, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          duration,
          ease,
          delay,
          scrollTrigger: {
            trigger: trigger || wrapper,
            start,
            toggleActions: 'play none none reverse',
          },
        }
      );
    });

    return () => ctx.revert();
  }, [imageRef, delay, duration, ease, scale, trigger, start]);
}

export function useParallax(
  elementRef: React.RefObject<HTMLElement>,
  options: {
    speed?: number;
    trigger?: string | Element;
    start?: string;
    end?: string;
  } = {}
) {
  const { speed = 0.3, trigger, start = 'top bottom', end = 'bottom top' } = options;

  useEffect(() => {
    const el = elementRef.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      gsap.to(el, {
        yPercent: -100 * speed,
        ease: 'none',
        scrollTrigger: {
          trigger: trigger || el,
          start,
          end,
          scrub: true,
        },
      });
    });

    return () => ctx.revert();
  }, [elementRef, speed, trigger, start, end]);
}

export function useCounter(
  elementRef: React.RefObject<HTMLElement>,
  target: number,
  options: {
    duration?: number;
    ease?: string;
    decimals?: number;
    prefix?: string;
    suffix?: string;
    trigger?: string | Element;
    start?: string;
  } = {}
) {
  const { duration = 2, ease = 'power2.out', decimals = 0, prefix = '', suffix = '', trigger, start = 'top 85%' } = options;

  useEffect(() => {
    const el = elementRef.current;
    if (!el) return;

    const obj = { value: 0 };

    const ctx = gsap.context(() => {
      gsap.to(obj, {
        value: target,
        duration,
        ease,
        scrollTrigger: {
          trigger: trigger || el,
          start,
          toggleActions: 'play none none reverse',
          onEnter: () => {
            gsap.to(obj, {
              value: target,
              duration,
              ease,
              onUpdate: () => {
                el.textContent = `${prefix}${obj.value.toFixed(decimals)}${suffix}`;
              },
            });
          },
        },
      });
    });

    return () => ctx.revert();
  }, [elementRef, target, duration, ease, decimals, prefix, suffix, trigger, start]);
}

export function useMagnetic(
  elementRef: React.RefObject<HTMLElement>,
  options: {
    strength?: number;
    radius?: number;
    ease?: string;
  } = {}
) {
  const { strength = 0.3, radius = 100, ease = 'power3.out' } = options;

  useEffect(() => {
    const el = elementRef.current;
    if (!el) return;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const deltaX = (e.clientX - centerX) * strength;
      const deltaY = (e.clientY - centerY) * strength;
      const distance = Math.sqrt(deltaX ** 2 + deltaY ** 2);

      if (distance <= radius) {
        gsap.to(el, { x: deltaX, y: deltaY, duration: 0.3, ease });
      }
    };

    const handleMouseLeave = () => {
      gsap.to(el, { x: 0, y: 0, duration: 0.5, ease: 'elastic.out(1, 0.5)' });
    };

    el.addEventListener('mousemove', handleMouseMove);
    el.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      el.removeEventListener('mousemove', handleMouseMove);
      el.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [elementRef, strength, radius, ease]);
}

export function useReducedMotion() {
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mediaQuery.matches);

    const handler = (event: MediaQueryListEvent) => {
      setReducedMotion(event.matches);
    };

    mediaQuery.addEventListener('change', handler);
    return () => mediaQuery.removeEventListener('change', handler);
  }, []);

  return reducedMotion;
}