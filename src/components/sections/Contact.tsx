'use client';

import { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/Button';
import { MapPin, Phone, Mail, Clock, Instagram, Facebook, Youtube, Map, ArrowRight, Check, MessageSquare, Calendar } from 'lucide-react';
import { querySelector, querySelectorAll } from '@/lib/animations';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const contactInfo = {
  address: {
    street: '[Studio Address Line 1]',
    city: 'Mathura',
    state: 'Uttar Pradesh',
    postalCode: '[PIN CODE]',
    country: 'India',
    formatted: '[Studio Address Line 1], Mathura, Uttar Pradesh [PIN CODE], India',
  },
  phone: '+91 XXXXX XXXXX',
  whatsapp: '+91 XXXXX XXXXX',
  email: 'hello@dreamgirlmakeupstudio.com',
  hours: [
    { day: 'Monday', open: '10:00', close: '20:30', isClosed: false },
    { day: 'Tuesday', open: '10:00', close: '20:30', isClosed: false },
    { day: 'Wednesday', open: '10:00', close: '20:30', isClosed: false },
    { day: 'Thursday', open: '10:00', close: '20:30', isClosed: false },
    { day: 'Friday', open: '10:00', close: '20:30', isClosed: false },
    { day: 'Saturday', open: '10:00', close: '20:30', isClosed: false },
    { day: 'Sunday', open: '10:00', close: '20:30', isClosed: false },
  ],
  social: {
    instagram: 'https://instagram.com/dreamgirlmakeupstudio',
    facebook: 'https://facebook.com/dreamgirlmakeupstudio',
    youtube: 'https://youtube.com/@dreamgirlmakeupstudio',
  },
  mapEmbedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3583.123456789!2d77.6735!3d27.4924!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjfCsDI5JzMzLjUiTiA3N8KwNDAnMjQuNiJF!5e0!3m2!1sen!2sin!4v1234567890!5m2!1sen!2sin',
};

const formatTime = (time: string) => {
  const [hours, minutes] = time.split(':');
  const hour = parseInt(hours, 10);
  const ampm = hour >= 12 ? 'PM' : 'AM';
  const displayHour = hour % 12 || 12;
  return `${displayHour}:${minutes} ${ampm}`;
};

export function Contact() {
  const sectionRef = useRef<HTMLElement>(null);
  const mapRef = useRef<HTMLIFrameElement>(null);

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
        querySelectorAll(sectionRef.current, '.contact-card'),
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          ease: 'power3.out',
          stagger: 0.1,
          scrollTrigger: {
            trigger: querySelector(sectionRef.current, '.contact-grid'),
            start: 'top 85%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      gsap.fromTo(
        querySelector(sectionRef.current, '.map-container'),
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: querySelector(sectionRef.current, '.map-container'),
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
      id="contact"
      className="section bg-background"
      aria-labelledby="contact-title"
    >
      <div className="container-custom">
        <header className="section-header">
          <span className="section-tag">Get In Touch</span>
          <h2 id="contact-title" className="section-title">
            Contact & Location
          </h2>
          <p className="section-subtitle">
            Visit our studio in Mathura or reach out to us. We&apos;re open daily
            from 10 AM to 8:30 PM for consultations and appointments.
          </p>
        </header>

        <div className="mt-12 lg:mt-16 grid gap-8 lg:grid-cols-2 xl:grid-cols-3">
          <div className="contact-card card p-6 lg:p-8 xl:col-span-2">
            <h3 className="text-heading-lg text-text-primary mb-6">Visit Our Studio</h3>
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-blush-100 flex items-center justify-center text-primary flex-shrink-0">
                  <MapPin className="w-6 h-6" aria-hidden="true" />
                </div>
                <div>
                  <h4 className="text-heading-sm text-text-primary mb-1">Address</h4>
                  <address className="text-body text-text-secondary not-italic leading-relaxed">
                    {contactInfo.address.street}<br />
                    {contactInfo.address.city}, {contactInfo.address.state} {contactInfo.address.postalCode}<br />
                    {contactInfo.address.country}
                  </address>
                  <p className="text-caption text-text-muted mt-2">
                    [Editable placeholder — please update with verified studio address]
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-blush-100 flex items-center justify-center text-primary flex-shrink-0">
                  <Phone className="w-6 h-6" aria-hidden="true" />
                </div>
                <div>
                  <h4 className="text-heading-sm text-text-primary mb-1">Phone</h4>
                  <a href={`tel:${contactInfo.phone}`} className="text-body text-text-secondary hover:text-primary transition-colors duration-fast">
                    {contactInfo.phone}
                  </a>
                  <p className="text-caption text-text-muted mt-1">Available during business hours</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-blush-100 flex items-center justify-center text-[#25D366] flex-shrink-0">
                  <MessageSquare className="w-6 h-6" aria-hidden="true" />
                </div>
                <div>
                  <h4 className="text-heading-sm text-text-primary mb-1">WhatsApp</h4>
                  <a href={`https://wa.me/91XXXXXXXXXX`} target="_blank" rel="noopener noreferrer" className="text-body text-text-secondary hover:text-[#25D366] transition-colors duration-fast flex items-center gap-2">
                    {contactInfo.whatsapp}
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                  <p className="text-caption text-text-muted mt-1">Quick enquiries & booking</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-blush-100 flex items-center justify-center text-primary flex-shrink-0">
                  <Mail className="w-6 h-6" aria-hidden="true" />
                </div>
                <div>
                  <h4 className="text-heading-sm text-text-primary mb-1">Email</h4>
                  <a href={`mailto:${contactInfo.email}`} className="text-body text-text-secondary hover:text-primary transition-colors duration-fast">
                    {contactInfo.email}
                  </a>
                  <p className="text-caption text-text-muted mt-1">For detailed enquiries & feedback</p>
                </div>
              </div>
            </div>
          </div>

          <div className="contact-card card p-6 lg:p-8">
            <h3 className="text-heading-lg text-text-primary mb-6">Opening Hours</h3>
            <div className="space-y-4">
              {contactInfo.hours.map((hour) => (
                <div key={hour.day} className="flex items-center justify-between py-3 border-b border-border-light last:border-0">
                  <span className="text-body text-text-secondary">{hour.day}</span>
                  <span className="text-body font-medium text-text-primary">
                    {hour.isClosed ? 'Closed' : `${formatTime(hour.open)} – ${formatTime(hour.close)}`}
                  </span>
                </div>
              ))}
              <p className="text-caption text-text-muted pt-2">
                Open all days including public holidays<br />
                [Editable placeholder — please verify holiday hours]
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-border-light">
              <h4 className="text-heading-sm text-text-primary mb-4">Follow Our Journey</h4>
              <div className="flex items-center gap-4">
                <a
                  href={contactInfo.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-charcoal-100 flex items-center justify-center text-text-secondary hover:text-primary hover:bg-blush-100 transition-all duration-fast"
                  aria-label="Follow us on Instagram"
                >
                  <Instagram className="w-5 h-5" aria-hidden="true" />
                </a>
                <a
                  href={contactInfo.social.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-charcoal-100 flex items-center justify-center text-text-secondary hover:text-primary hover:bg-blush-100 transition-all duration-fast"
                  aria-label="Follow us on Facebook"
                >
                  <Facebook className="w-5 h-5" aria-hidden="true" />
                </a>
                <a
                  href={contactInfo.social.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-charcoal-100 flex items-center justify-center text-text-secondary hover:text-primary hover:bg-blush-100 transition-all duration-fast"
                  aria-label="Subscribe on YouTube"
                >
                  <Youtube className="w-5 h-5" aria-hidden="true" />
                </a>
              </div>
              <p className="text-caption text-text-muted mt-4">
                [Editable placeholders — please update with verified social URLs]
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 lg:mt-16">
          <h3 className="text-heading-lg text-text-primary text-center mb-8">Find Us on Map</h3>
          <div className="map-container relative rounded-xl overflow-hidden bg-charcoal-100 aspect-[16/9] lg:aspect-[21/9]">
            <iframe
              ref={mapRef}
              src={contactInfo.mapEmbedUrl}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="DreamGirl Makeup Studio location on Google Maps"
              aria-label="DreamGirl Makeup Studio location on Google Maps"
            />
            <div className="absolute bottom-4 right-4 bg-surface-elevated/95 backdrop-blur-sm px-4 py-2 rounded-lg shadow-medium text-body-sm text-text-secondary">
              <Map className="w-4 h-4 inline-block mr-1" aria-hidden="true" />
              [Editable placeholder — update with verified Google Maps embed URL]
            </div>
          </div>
        </div>

        <div className="mt-12 lg:mt-16 p-6 lg:p-8 rounded-xl bg-surface border border-border-light">
          <h3 className="text-heading-lg text-text-primary text-center mb-6">Quick Links</h3>
          <div className="flex flex-wrap items-center justify-center gap-4">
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
              <Calendar className="w-4 h-4 mr-2" aria-hidden="true" />
              Book Appointment
            </Button>
            <Button
              variant="whatsapp"
              size="md"
              onClick={() => window.open('https://wa.me/91XXXXXXXXXX', '_blank')}
            >
              <MessageSquare className="w-4 h-4 mr-2" aria-hidden="true" />
              WhatsApp Enquiry
            </Button>
            <Button
              variant="ghost"
              size="md"
              onClick={() => window.open(`mailto:${contactInfo.email}`, '_blank')}
            >
              <Mail className="w-4 h-4 mr-2" aria-hidden="true" />
              Email Us
            </Button>
            <Button
              variant="ghost"
              size="md"
              onClick={() => window.open(`tel:${contactInfo.phone}`, '_blank')}
            >
              <Phone className="w-4 h-4 mr-2" aria-hidden="true" />
              Call Now
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
