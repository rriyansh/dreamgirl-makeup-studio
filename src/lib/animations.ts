import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export { gsap, ScrollTrigger };

/**
 * Safely query for an element, throwing if not found in development
 */
export function querySelector<T extends Element = Element>(
  parent: ParentNode | null | undefined,
  selector: string
): T | null {
  if (!parent) return null;
  const element = parent.querySelector(selector);
  if (!element) {
    if (process.env.NODE_ENV === 'development') {
      console.warn(`Element not found: ${selector}`);
    }
    return null;
  }
  return element as T;
}

/**
 * Safely query for multiple elements
 */
export function querySelectorAll<T extends Element = Element>(
  parent: ParentNode | null | undefined,
  selector: string
): T[] {
  if (!parent) return [];
  return Array.from(parent.querySelectorAll(selector)) as T[];
}

export const animationDefaults = {
  duration: 0.8,
  ease: 'power3.out',
};

export const scrollDefaults = {
  start: 'top 80%',
  end: 'bottom 20%',
  toggleActions: 'play none none reverse',
};

export function createTextReveal(
  element: HTMLElement | Element | string,
  options: {
    type?: 'words' | 'lines' | 'chars';
    delay?: number;
    stagger?: number;
    duration?: number;
    ease?: string;
    from?: gsap.TweenVars;
    to?: gsap.TweenVars;
  } = {}
) {
  const {
    type = 'lines',
    delay = 0,
    stagger = 0.05,
    duration = 0.8,
    ease = 'power3.out',
    from = { opacity: 0, y: '1.2em' },
    to = { opacity: 1, y: 0 },
  } = options;

  const elements = typeof element === 'string' ? document.querySelectorAll(element) : [element];

  elements.forEach((el) => {
    if (!el) return;

    let splitText: string[] = [];

    if (type === 'lines') {
      splitText = el.textContent?.split('\n').filter(Boolean) || [];
      if (splitText.length === 1) {
        splitText = el.textContent?.split('. ').filter(Boolean) || [];
      }
    } else if (type === 'words') {
      splitText = el.textContent?.split(' ').filter(Boolean) || [];
    } else {
      splitText = el.textContent?.split('') || [];
    }

    if (splitText.length === 0) return;

    el.innerHTML = splitText
      .map((text) => `<span style="display: inline-block; overflow: hidden;">${text}</span>`)
      .join(type === 'words' ? ' ' : type === 'lines' ? '<br>' : '');

    const spans = el.querySelectorAll('span');

    gsap.fromTo(
      spans,
      from,
      {
        ...to,
        duration,
        ease,
        stagger,
        delay,
        scrollTrigger: {
          trigger: el,
          start: 'top 85%',
          toggleActions: 'play none none reverse',
        },
      }
    );
  });
}

export function createFadeUp(
  elements: HTMLElement | Element | NodeListOf<Element> | string,
  options: {
    delay?: number;
    stagger?: number;
    duration?: number;
    ease?: string;
    y?: number;
    trigger?: string | Element;
    start?: string;
    end?: string;
    scrub?: boolean | number;
  } = {}
) {
  const {
    delay = 0,
    stagger = 0.1,
    duration = 0.8,
    ease = 'power3.out',
    y = 40,
    trigger,
    start = 'top 85%',
    end = 'bottom 20%',
    scrub = false,
  } = options;

  const els = typeof elements === 'string'
    ? document.querySelectorAll(elements)
    : elements instanceof NodeList
    ? elements
    : [elements];

  gsap.fromTo(
    els,
    { opacity: 0, y },
    {
      opacity: 1,
      y: 0,
      duration,
      ease,
      stagger,
      delay,
      scrollTrigger: {
        trigger: trigger || els[0],
        start,
        end,
        scrub,
        toggleActions: scrub ? undefined : 'play none none reverse',
      },
    }
  );
}

export function createStaggerReveal(
  container: HTMLElement | Element | string,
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
  const {
    delay = 0,
    stagger = 0.1,
    duration = 0.6,
    ease = 'power3.out',
    y = 30,
    x = 0,
    scale = 1,
    trigger,
    start = 'top 85%',
  } = options;

  const containerEl = typeof container === 'string' ? document.querySelector(container) : container;
  if (!containerEl) return;

  const items = containerEl.querySelectorAll(selector);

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
        trigger: trigger || containerEl,
        start,
        toggleActions: 'play none none reverse',
      },
    }
  );
}

export function createImageReveal(
  image: HTMLElement | Element | string,
  options: {
    delay?: number;
    duration?: number;
    ease?: string;
    scale?: number;
    trigger?: string | Element;
    start?: string;
  } = {}
) {
  const {
    delay = 0,
    duration = 1.2,
    ease = 'power3.out',
    scale = 1.15,
    trigger,
    start = 'top 85%',
  } = options;

  const img = typeof image === 'string' ? document.querySelector(image) : image;
  if (!img) return;

  const wrapper = img.parentElement;
  if (!wrapper) return;

  wrapper.style.overflow = 'hidden';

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
}

export function createParallax(
  element: HTMLElement | Element | string,
  options: {
    speed?: number;
    trigger?: string | Element;
    start?: string;
    end?: string;
  } = {}
) {
  const { speed = 0.3, trigger, start = 'top bottom', end = 'bottom top' } = options;

  const el = typeof element === 'string' ? document.querySelector(element) : element;
  if (!el) return;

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
}

export function createCounter(
  element: HTMLElement | Element | string,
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
  const {
    duration = 2,
    ease = 'power2.out',
    decimals = 0,
    prefix = '',
    suffix = '',
    trigger,
    start = 'top 85%',
  } = options;

  const el = typeof element === 'string' ? document.querySelector(element) : element;
  if (!el) return;

  const obj = { value: 0 };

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
}

export function createMagneticEffect(
  element: HTMLElement | Element | string,
  options: {
    strength?: number;
    radius?: number;
    ease?: string;
  } = {}
) {
  const { strength = 0.3, radius = 100, ease = 'power3.out' } = options;

  const el = (typeof element === 'string' ? document.querySelector(element) : element) as HTMLElement | null;
  if (!el) return;

  const handleMouseMove = (e: MouseEvent) => {
    const rect = el.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const deltaX = (e.clientX - centerX) * strength;
    const deltaY = (e.clientY - centerY) * strength;
    const distance = Math.sqrt(deltaX ** 2 + deltaY ** 2);

    if (distance <= radius) {
      gsap.to(el, {
        x: deltaX,
        y: deltaY,
        duration: 0.3,
        ease,
      });
    }
  };

  const handleMouseLeave = () => {
    gsap.to(el, {
      x: 0,
      y: 0,
      duration: 0.5,
      ease: 'elastic.out(1, 0.5)',
    });
  };

  el.addEventListener('mousemove', handleMouseMove);
  el.addEventListener('mouseleave', handleMouseLeave);

  return () => {
    el.removeEventListener('mousemove', handleMouseMove);
    el.removeEventListener('mouseleave', handleMouseLeave);
  };
}

export function createHorizontalScroll(
  container: HTMLElement | Element | string,
  options: {
    speed?: number;
    direction?: 'left' | 'right';
    trigger?: string | Element;
    start?: string;
    end?: string;
  } = {}
) {
  const { speed = 1, direction = 'left', trigger, start = 'top bottom', end = 'bottom top' } = options;

  const el = typeof container === 'string' ? document.querySelector(container) : container;
  if (!el) return;

  const scrollDistance = el.scrollWidth - window.innerWidth;

  gsap.to(el, {
    x: direction === 'left' ? -scrollDistance : scrollDistance,
    ease: 'none',
    scrollTrigger: {
      trigger: trigger || el,
      start,
      end,
      scrub: speed,
      invalidateOnRefresh: true,
    },
  });
}

export function initSmoothScroll() {
  if (typeof window === 'undefined') return;

  const links = document.querySelectorAll('a[href^="#"]');

  links.forEach((link) => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href');
      if (!href || href === '#') return;

      const target = document.querySelector(href);
      if (!target) return;

      e.preventDefault();

      const header = document.querySelector('header');
      const headerHeight = header?.offsetHeight || 0;

      const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - headerHeight;

      window.scrollTo({
        top: targetPosition,
        behavior: 'smooth',
      });

      (target as HTMLElement).focus({ preventScroll: true });
    });
  });
}

export function createSectionTransition(
  fromSection: HTMLElement | Element | string,
  toSection: HTMLElement | Element | string,
  options: {
    duration?: number;
    ease?: string;
  } = {}
) {
  const { duration = 0.8, ease = 'power3.inOut' } = options;

  const from = typeof fromSection === 'string' ? document.querySelector(fromSection) : fromSection;
  const to = typeof toSection === 'string' ? document.querySelector(toSection) : toSection;

  if (!from || !to) return;

  const tl = gsap.timeline();

  tl.to(from, {
    opacity: 0,
    y: -30,
    duration: duration / 2,
    ease,
  })
    .to(
      to,
      {
        opacity: 1,
        y: 0,
        duration: duration / 2,
        ease,
      },
      '-=0.2'
    );

  return tl;
}

export function killAllScrollTriggers() {
  ScrollTrigger.getAll().forEach((st) => st.kill());
}

export function refreshScrollTriggers() {
  ScrollTrigger.refresh();
}

export function matchMedia(
  query: string,
  callback: (context: ScrollTrigger) => void
) {
  return ScrollTrigger.matchMedia({ [query]: callback });
}