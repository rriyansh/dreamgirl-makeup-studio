'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/Button';
import { Input, Textarea, Select, Checkbox } from '@/components/ui/Input';
import { Modal } from '@/components/ui/Modal';
import { Check, X, Loader2, MessageSquare, Calendar, Clock, Phone, Mail, AlertCircle, CheckCircle } from 'lucide-react';
import { formatWhatsAppLink } from '@/lib/utils';
import { motion, AnimatePresence } from 'framer-motion';

const bookingSchema = z.object({
  fullName: z.string().min(2, 'Full name must be at least 2 characters'),
  phone: z.string().min(10, 'Please enter a valid 10-digit phone number').regex(/^[6-9]\d{9}$/, 'Please enter a valid Indian mobile number'),
  whatsapp: z.string().optional().refine((val) => !val || val.length === 0 || /^[6-9]\d{9}$/.test(val), 'Please enter a valid WhatsApp number'),
  serviceId: z.string().min(1, 'Please select a service'),
  preferredDate: z.string().min(1, 'Please select a preferred date'),
  preferredTime: z.string().optional(),
  message: z.string().optional(),
  consent: z.boolean().refine((val) => val === true, 'You must agree to the terms'),
});

type BookingFormData = z.infer<typeof bookingSchema>;

const serviceOptions = [
  { value: '', label: 'Select a service', disabled: true },
  { value: 'bridal-hd-makeup', label: 'HD Bridal Makeup' },
  { value: 'bridal-airbrush-makeup', label: 'Airbrush Bridal Makeup' },
  { value: 'bridal-natural-makeup', label: 'Natural Bridal Makeup' },
  { value: 'engagement-makeup', label: 'Engagement Makeup' },
  { value: 'reception-makeup', label: 'Reception Makeup' },
  { value: 'party-makeup', label: 'Party Makeup' },
  { value: 'bridal-hair-styling', label: 'Bridal Hair Styling' },
  { value: 'hair-spa', label: 'Hair Spa Treatment' },
  { value: 'keratin-treatment', label: 'Keratin Smoothening' },
  { value: 'hair-smoothening', label: 'Hair Smoothening' },
  { value: 'balayage-highlights', label: 'Balayage & Highlights' },
  { value: 'hydrating-facial', label: 'Hydrating Skin Ritual' },
  { value: 'custom-facial', label: 'Customised Facial' },
  { value: 'pre-bridal-package', label: 'Pre-Bridal Package' },
  { value: 'gentle-waxing', label: 'Gentle Waxing' },
  { value: 'gel-extensions', label: 'Gel Nail Extensions' },
  { value: 'bridal-nail-art', label: 'Bridal Nail Art' },
  { value: 'gel-polish', label: 'Gel Polish Manicure' },
  { value: 'other', label: 'Other / Custom Package' },
];

const timeSlots = [
  { value: '', label: 'Select preferred time (optional)', disabled: true },
  { value: '10:00', label: '10:00 AM' },
  { value: '11:00', label: '11:00 AM' },
  { value: '12:00', label: '12:00 PM' },
  { value: '13:00', label: '1:00 PM' },
  { value: '14:00', label: '2:00 PM' },
  { value: '15:00', label: '3:00 PM' },
  { value: '16:00', label: '4:00 PM' },
  { value: '17:00', label: '5:00 PM' },
  { value: '18:00', label: '6:00 PM' },
  { value: '19:00', label: '7:00 PM' },
];

export function Booking() {
  const [toasts, setToasts] = useState<Array<{ id: string; type: 'success' | 'error'; title: string; message?: string }>>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [modalData, setModalData] = useState<Partial<BookingFormData> | null>(null);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors, isValid },
  } = useForm<BookingFormData>({
    resolver: zodResolver(bookingSchema),
    mode: 'onBlur',
    defaultValues: {
      preferredTime: '',
      whatsapp: '',
      message: '',
      consent: false,
    },
  });

  const selectedService = watch('serviceId');
  const preferredDate = watch('preferredDate');

  const addToast = (type: 'success' | 'error', title: string, message?: string) => {
    const id = Math.random().toString(36).slice(2, 9);
    setToasts((prev) => [...prev, { id, type, title, message }]);
    setTimeout(() => removeToast(id), 5000);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const getMinDate = () => {
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);
    return tomorrow.toISOString().split('T')[0];
  };

  const getMaxDate = () => {
    const maxDate = new Date();
    maxDate.setMonth(maxDate.getMonth() + 3);
    return maxDate.toISOString().split('T')[0];
  };

  const handleWhatsAppEnquiry = (data: BookingFormData) => {
    const message = `Hello DreamGirl Makeup Studio,%0A%0A` +
      `I would like to enquire about booking an appointment.%0A%0A` +
      `Name: ${data.fullName}%0A` +
      `Phone: ${data.phone}%0A` +
      `Service: ${serviceOptions.find(s => s.value === data.serviceId)?.label || data.serviceId}%0A` +
      `Preferred Date: ${data.preferredDate}%0A` +
      `Preferred Time: ${data.preferredTime || 'Flexible'}%0A` +
      `${data.message ? `%0AMessage: ${data.message}` : ''}%0A%0A` +
      `Please let me know availability and pricing. Thank you!`;

    const whatsappUrl = formatWhatsAppLink('XXXXXXXXXX', message);
    window.open(whatsappUrl, '_blank');
  };

  const onSubmit = async (data: BookingFormData) => {
    setIsSubmitting(true);

    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1500));

      // In production, this would be an actual API call
      // const response = await fetch('/api/booking', { method: 'POST', body: JSON.stringify(data) });

      setModalData(data);
      setShowSuccessModal(true);
      addToast('success', 'Booking Request Submitted', 'We will contact you within 2 hours to confirm availability.');
    } catch {
      addToast('error', 'Submission Failed', 'Please try again or contact us directly via WhatsApp.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const closeSuccessModal = () => {
    setShowSuccessModal(false);
    setModalData(null);
  };

  return (
    <section id="booking" className="section bg-surface" aria-labelledby="booking-title">
      <div className="container-custom">
        <header className="section-header max-w-2xl">
          <span className="section-tag">Reserve Your Time</span>
          <h2 id="booking-title" className="section-title">
            Booking & Consultation
          </h2>
          <p className="section-subtitle">
            Schedule your personalised beauty appointment. Our team will confirm
            availability within 2 hours during business hours.
          </p>
        </header>

        <div className="mt-12 lg:mt-16 max-w-3xl mx-auto">
          <div className="bg-surface-elevated rounded-xl border border-border-light p-6 lg:p-8">
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6" noValidate>
              <div className="grid gap-6 sm:grid-cols-2">
                <Input
                  {...register('fullName')}
                  label="Full Name"
                  placeholder="Priya Sharma"
                  error={errors.fullName?.message}
                  autoComplete="name"
                />
                <Input
                  {...register('phone')}
                  label="Phone Number"
                  type="tel"
                  placeholder="98765 43210"
                  error={errors.phone?.message}
                  autoComplete="tel"
                  leftIcon={<Phone className="w-5 h-5" />}
                />
              </div>

              <Input
                {...register('whatsapp')}
                label="WhatsApp Number (optional)"
                type="tel"
                placeholder="98765 43210 (if different from above)"
                error={errors.whatsapp?.message}
                autoComplete="tel"
                leftIcon={<MessageSquare className="w-5 h-5 text-[#25D366]" />}
                hint="We'll send confirmation and updates via WhatsApp"
              />

              <Select
                {...register('serviceId')}
                label="Select Service"
                options={serviceOptions}
                placeholder="Choose a service"
                error={errors.serviceId?.message}
              />

              <div className="grid gap-6 sm:grid-cols-2">
                <Input
                  {...register('preferredDate')}
                  label="Preferred Date"
                  type="date"
                  min={getMinDate()}
                  max={getMaxDate()}
                  error={errors.preferredDate?.message}
                  autoComplete="bday"
                  leftIcon={<Calendar className="w-5 h-5" />}
                />
                <Select
                  {...register('preferredTime')}
                  label="Preferred Time (optional)"
                  options={timeSlots}
                  placeholder="Select time"
                  error={errors.preferredTime?.message}
                />
              </div>

              <Textarea
                {...register('message')}
                label="Additional Details (optional)"
                placeholder="Any specific requirements, allergies, outfit details, or questions..."
                rows={4}
                hint="Help us prepare better for your appointment"
              />

              <Checkbox
                {...register('consent')}
                label="I agree to be contacted by DreamGirl Makeup Studio via phone/WhatsApp for appointment confirmation and updates."
                description="Your information will not be shared with third parties. Read our Privacy Policy for details."
                error={errors.consent?.message}
              />

              <div className="flex flex-col sm:flex-row gap-4 pt-4 border-t border-border-light">
                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  className="flex-1"
                  loading={isSubmitting}
                  disabled={!isValid || isSubmitting}
                >
                  <Check className="w-5 h-5" aria-hidden="true" />
                  Submit Booking Request
                </Button>
                <Button
                  type="button"
                  variant="whatsapp"
                  size="lg"
                  className="flex-1"
                  onClick={() => handleWhatsAppEnquiry(watch())}
                  disabled={isSubmitting}
                >
                  <MessageSquare className="w-5 h-5" aria-hidden="true" />
                  WhatsApp Enquiry
                </Button>
              </div>
            </form>

            <div className="mt-6 p-4 bg-charcoal-50 rounded-lg border border-border-light">
              <div className="flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" aria-hidden="true" />
                <div className="text-body-sm text-text-secondary">
                  <p className="font-medium text-text-primary mb-1">Important Note</p>
                  <p>
                    Submitting this form sends a booking <strong>enquiry</strong>, not a confirmed appointment.
                    Our front desk will contact you within 2 hours (during business hours: 10 AM – 8:30 PM)
                    to verify availability and confirm your booking.
                  </p>
                  <p className="mt-2">
                    For urgent bookings, please call or WhatsApp us directly at{' '}
                    <a href="tel:+91XXXXXXXXXX" className="text-primary hover:underline">+91 XXXXX XXXXX</a>
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-3 text-center">
            <div className="p-4">
              <Phone className="w-6 h-6 mx-auto text-primary mb-2" aria-hidden="true" />
              <p className="text-caption text-text-secondary mb-1">Call Us</p>
              <a href="tel:+91XXXXXXXXXX" className="text-body font-medium text-text-primary hover:text-primary transition-colors">+91 XXXXX XXXXX</a>
            </div>
            <div className="p-4">
              <MessageSquare className="w-6 h-6 mx-auto text-[#25D366] mb-2" aria-hidden="true" />
              <p className="text-caption text-text-secondary mb-1">WhatsApp</p>
              <a href="https://wa.me/91XXXXXXXXXX" target="_blank" rel="noopener noreferrer" className="text-body font-medium text-text-primary hover:text-primary transition-colors">Chat Now</a>
            </div>
            <div className="p-4">
              <Clock className="w-6 h-6 mx-auto text-primary mb-2" aria-hidden="true" />
              <p className="text-caption text-text-secondary mb-1">Business Hours</p>
              <p className="text-body font-medium text-text-primary">Daily 10:00 AM – 8:30 PM</p>
            </div>
          </div>
        </div>
      </div>

      <Modal
        isOpen={showSuccessModal}
        onClose={closeSuccessModal}
        title="Booking Request Received"
        size="md"
      >
        <div className="space-y-6 text-center">
          <div className="w-16 h-16 mx-auto rounded-full bg-success/10 flex items-center justify-center text-success">
            <CheckCircle className="w-8 h-8" aria-hidden="true" />
          </div>
          <div>
            <h3 className="text-heading-md text-text-primary mb-2">Thank You, {modalData?.fullName}!</h3>
            <p className="text-body text-text-secondary">
              Your booking request for <strong>{serviceOptions.find(s => s.value === modalData?.serviceId)?.label}</strong>
              on <strong>{modalData?.preferredDate}</strong>
              {modalData?.preferredTime ? ` at ${new Date(`2000-01-01T${modalData.preferredTime}`).toLocaleTimeString('en-IN', { hour: 'numeric', minute: '2-digit', hour12: true })}` : ''}
              has been received.
            </p>
          </div>
          <div className="p-4 bg-charcoal-50 rounded-lg text-left">
            <p className="text-body-sm text-text-secondary mb-2"><strong>What happens next:</strong></p>
            <ul className="space-y-1 text-body-sm text-text-secondary" role="list">
              <li className="flex items-center gap-2"><Check className="w-4 h-4 text-success flex-shrink-0" aria-hidden="true" />Our team will call/WhatsApp you within 2 hours</li>
              <li className="flex items-center gap-2"><Check className="w-4 h-4 text-success flex-shrink-0" aria-hidden="true" />We&apos;ll confirm availability for your preferred date/time</li>
              <li className="flex items-center gap-2"><Check className="w-4 h-4 text-success flex-shrink-0" aria-hidden="true" />Discuss any customisations or questions</li>
              <li className="flex items-center gap-2"><Check className="w-4 h-4 text-success flex-shrink-0" aria-hidden="true" />Finalise and confirm your appointment</li>
            </ul>
          </div>
          <Button variant="primary" onClick={closeSuccessModal} className="w-full">
            Close
          </Button>
        </div>
      </Modal>

      <AnimatePresence>
        {toasts.map((toast) => (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className={cn('toast fixed bottom-6 right-6 z-50 flex items-center gap-3 px-5 py-4 rounded-lg shadow-xl', toast.type === 'success' ? 'bg-success' : 'bg-error')}
            role="alert"
            aria-live="polite"
          >
            <div className="flex-1">
              <p className="font-medium text-body">{toast.title}</p>
              {toast.message && <p className="text-body-sm text-white/80 mt-0.5">{toast.message}</p>}
            </div>
            <button
              onClick={() => removeToast(toast.id)}
              className="p-1 text-white/60 hover:text-white transition-colors duration-fast"
              aria-label="Dismiss notification"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </section>
  );
}
