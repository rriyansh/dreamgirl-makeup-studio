'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, User, ShoppingBag } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/Button';
import { motion, AnimatePresence } from 'framer-motion';

const navItems = [
  { label: 'Services', href: '#services' },
  { label: 'Bridal', href: '#bridal' },
  { label: 'Hair Care', href: '#hair-care' },
  { label: 'Skin & Beauty', href: '#skin-beauty' },
  { label: 'Nails', href: '#nails' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Studio', href: '#studio' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'Contact', href: '#contact' },
];

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [pathname]);

  const scrollToSection = (href: string) => {
    if (!href.startsWith('#')) return;
    const target = document.querySelector(href) as HTMLElement | null;
    if (target) {
      const headerHeight = document.querySelector('header')?.offsetHeight || 80;
      const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - headerHeight;
      window.scrollTo({ top: targetPosition, behavior: 'smooth' });
      target.setAttribute('tabindex', '-1');
      target.focus({ preventScroll: true });
      target.removeAttribute('tabindex');
    }
  };

  const handleAnchorClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.startsWith('#')) {
      e.preventDefault();
      scrollToSection(href);
    }
  };

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-40 transition-all duration-fast ease-out-expo',
        isScrolled && 'header-scrolled'
      )}
      role="banner"
    >
      <nav
        className="container-custom flex h-[80px] lg:h-[84px] items-center justify-between"
        aria-label="Main navigation"
      >
        <Link
          href="/"
          className="flex items-center gap-3 shrink-0 z-10"
          aria-label="DreamGirl Makeup Studio - Home"
        >
          <span className="text-display-sm font-display font-medium text-text-primary tracking-tight">
            DREAM GIRL
          </span>
          <span className="hidden lg:inline-block w-px h-6 bg-border-dark" aria-hidden="true" />
          <span className="text-overline text-primary tracking-widest">MAKEUP STUDIO</span>
        </Link>

        <div className="hidden lg:flex lg:items-center lg:gap-8 lg:mx-auto">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={(e) => handleAnchorClick(e, item.href)}
              className="text-body-sm font-medium text-text-secondary hover:text-primary transition-colors duration-fast relative after:absolute after:bottom-[-4px] after:left-0 after:w-full after:h-[1px] after:bg-primary after:scale-x-0 after:origin-bottom-right after:transition-transform after:duration-fast hover:after:scale-x-100 hover:after:origin-bottom-left"
            >
              {item.label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-4 shrink-0 z-10">
          <Link
            href="#booking"
            onClick={(e) => handleAnchorClick(e, '#booking')}
            className="hidden sm:flex items-center gap-2 px-4 py-2 text-caption font-medium uppercase tracking-wider text-text-secondary hover:text-primary transition-colors duration-fast"
          >
            <User className="w-4 h-4" aria-hidden="true" />
            Book Now
          </Link>

          <Button
            variant="primary"
            size="sm"
            className="hidden lg:inline-flex"
            onClick={() => scrollToSection('#booking')}
          >
            Book Appointment
          </Button>

          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 rounded-lg text-text-primary hover:bg-charcoal-100 transition-colors duration-fast"
            aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-menu"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="nav-overlay lg:hidden"
              onClick={() => setIsMobileMenuOpen(false)}
              aria-hidden="true"
            />
            <motion.aside
              id="mobile-menu"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="nav-drawer lg:hidden"
              role="navigation"
              aria-label="Mobile navigation"
            >
              <div className="flex h-full flex-col">
                <div className="flex items-center justify-between p-6 border-b border-border-light">
                  <span className="text-heading-sm font-medium text-text-primary">Menu</span>
                  <button
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="p-2 rounded-lg text-text-muted hover:text-text-primary hover:bg-charcoal-100 transition-colors duration-fast"
                    aria-label="Close menu"
                  >
                    <X className="w-6 h-6" />
                  </button>
                </div>
                <nav className="flex-1 overflow-y-auto px-6 py-6 space-y-4">
                  {navItems.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={(e) => handleAnchorClick(e, item.href)}
                      className="block py-3 text-body font-medium text-text-secondary hover:text-primary transition-colors duration-fast border-b border-border-light"
                    >
                      {item.label}
                    </Link>
                  ))}
                  <div className="pt-4 border-t border-border-light space-y-3">
                    <Link
                      href="#booking"
                      onClick={(e) => handleAnchorClick(e, '#booking')}
                      className="block w-full text-center px-6 py-3.5 text-caption font-medium uppercase tracking-wider bg-primary text-primary-foreground rounded-none hover:bg-primary-dark transition-colors duration-fast"
                    >
                      Book Appointment
                    </Link>
                    <Link
                      href="https://wa.me/91XXXXXXXXXX"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block w-full text-center px-6 py-3.5 text-caption font-medium uppercase tracking-wider border-2 border-charcoal-900 text-charcoal-900 rounded-none hover:bg-charcoal-900 hover:text-ivory-50 transition-colors duration-fast"
                    >
                      WhatsApp Enquiry
                    </Link>
                  </div>
                </nav>
                <div className="p-6 border-t border-border-light">
                  <p className="text-body-sm text-text-muted text-center">
                    Mathura, Uttar Pradesh, India
                  </p>
                </div>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}