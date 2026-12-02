import Link from 'next/link';
import { MapPin, Phone, Mail, Clock, Instagram, Facebook, Youtube, ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/Button';

const footerLinks = {
  services: [
    { label: 'Bridal Makeup', href: '#bridal' },
    { label: 'Engagement Makeup', href: '#bridal' },
    { label: 'Reception Makeup', href: '#bridal' },
    { label: 'Party Makeup', href: '#services' },
    { label: 'Hair Styling', href: '#hair-care' },
    { label: 'Hair Spa & Treatments', href: '#hair-care' },
    { label: 'Skin Rituals', href: '#skin-beauty' },
    { label: 'Pre-Bridal Packages', href: '#bridal' },
    { label: 'Nail Extensions', href: '#nails' },
    { label: 'Nail Art', href: '#nails' },
  ],
  company: [
    { label: 'About Us', href: '#studio' },
    { label: 'Our Studio', href: '#studio' },
    { label: 'Bridal Gallery', href: '#gallery' },
    { label: 'Testimonials', href: '#testimonials' },
    { label: 'Book Appointment', href: '#booking' },
  ],
  support: [
    { label: 'Contact Us', href: '#contact' },
    { label: 'FAQs', href: '#faq' },
    { label: 'Privacy Policy', href: '/privacy' },
    { label: 'Terms of Service', href: '/terms' },
  ],
};

const socialLinks = [
  { name: 'Instagram', href: 'https://instagram.com/dreamgirlmakeupstudio', icon: Instagram, ariaLabel: 'Follow us on Instagram' },
  { name: 'Facebook', href: 'https://facebook.com/dreamgirlmakeupstudio', icon: Facebook, ariaLabel: 'Follow us on Facebook' },
  { name: 'YouTube', href: 'https://youtube.com/@dreamgirlmakeupstudio', icon: Youtube, ariaLabel: 'Subscribe on YouTube' },
];

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-charcoal-950 text-ivory-100" role="contentinfo">
      <div className="container-custom py-16 lg:py-24 xl:py-32">
        <div className="grid gap-12 lg:grid-cols-2 xl:grid-cols-5">
          <div className="xl:col-span-2 space-y-8">
            <Link href="/" className="flex items-center gap-3" aria-label="DreamGirl Makeup Studio - Home">
              <span className="text-display-sm font-display font-medium tracking-tight">DREAM GIRL</span>
              <span className="w-px h-6 bg-charcoal-700" aria-hidden="true" />
              <span className="text-overline text-primary tracking-widest">MAKEUP STUDIO</span>
            </Link>
            <p className="text-body text-ivory-100/70 max-w-xs leading-relaxed">
              Mathura's premier luxury bridal makeup and beauty studio since 2018.
              Offering personalised beauty experiences with natural bridal looks,
              premium hair care, and bespoke skincare rituals.
            </p>
            <div className="flex items-center gap-6">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-ivory-100/50 hover:text-primary transition-colors duration-fast"
                  aria-label={social.ariaLabel}
                >
                  <social.icon className="w-5 h-5" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          <nav aria-label="Services">
            <h3 className="text-heading-sm font-medium mb-6">Services</h3>
            <ul className="space-y-3" role="list">
              {footerLinks.services.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-body-sm text-ivory-100/70 hover:text-primary transition-colors duration-fast link-underline"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Company">
            <h3 className="text-heading-sm font-medium mb-6">Company</h3>
            <ul className="space-y-3" role="list">
              {footerLinks.company.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-body-sm text-ivory-100/70 hover:text-primary transition-colors duration-fast link-underline"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Support">
            <h3 className="text-heading-sm font-medium mb-6">Support</h3>
            <ul className="space-y-3" role="list">
              {footerLinks.support.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-body-sm text-ivory-100/70 hover:text-primary transition-colors duration-fast link-underline"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-16 lg:mt-20 pt-8 lg:pt-12 border-t border-charcoal-800">
          <div className="grid gap-8 lg:grid-cols-3 lg:gap-4">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div className="flex flex-wrap items-center gap-6 text-body-sm text-ivory-100/60">
                <span className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-primary" aria-hidden="true" />
                  Mathura, Uttar Pradesh, India
                </span>
                <span className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-primary" aria-hidden="true" />
                  <a href="tel:+91XXXXXXXXXX" className="hover:text-primary transition-colors duration-fast">+91 XXXXX XXXXX</a>
                </span>
                <span className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-primary" aria-hidden="true" />
                  <a href="mailto:hello@dreamgirlmakeupstudio.com" className="hover:text-primary transition-colors duration-fast">hello@dreamgirlmakeupstudio.com</a>
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-6 text-body-sm text-ivory-100/60">
                <span className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-primary" aria-hidden="true" />
                  Daily 10:00 AM – 8:30 PM
                </span>
              </div>
            </div>

            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <p className="text-body-sm text-ivory-100/50">
                &copy; {currentYear} DreamGirl Makeup Studio. All rights reserved.
              </p>
              <div className="flex items-center gap-4 text-body-sm text-ivory-100/50">
                <Link href="/privacy" className="hover:text-primary transition-colors duration-fast link-underline">
                  Privacy Policy
                </Link>
                <span aria-hidden="true">·</span>
                <Link href="/terms" className="hover:text-primary transition-colors duration-fast link-underline">
                  Terms of Service
                </Link>
              </div>
            </div>

            <div className="lg:col-span-3 lg:flex lg:items-center lg:justify-end">
              <Button variant="ghost" size="sm" className="text-ivory-100 hover:text-primary">
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
                Back to Top
              </Button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}