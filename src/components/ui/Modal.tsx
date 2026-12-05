'use client';

import Image from "next/image";
import { Fragment, ReactNode } from 'react';
import { X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { motion, AnimatePresence } from 'framer-motion';

export interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  description?: string;
  children: ReactNode;
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'full';
  closeOnOverlayClick?: boolean;
  closeOnEscape?: boolean;
  className?: string;
}

export function Modal({
  isOpen,
  onClose,
  title,
  description,
  children,
  size = 'md',
  closeOnOverlayClick = true,
  closeOnEscape = true,
  className,
}: ModalProps) {
  const sizeStyles = cn({
    'max-w-sm': size === 'sm',
    'max-w-md': size === 'md',
    'max-w-lg': size === 'lg',
    'max-w-2xl': size === 'xl',
    'max-w-[90vw]': size === 'full',
  });

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'Escape' && closeOnEscape) {
      onClose();
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <Fragment>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 bg-charcoal-950/60 backdrop-blur-sm"
            onClick={closeOnOverlayClick ? onClose : undefined}
            aria-hidden="true"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className={cn('fixed inset-0 z-50 flex items-center justify-center p-4', size === 'full' && 'items-start pt-10')}
            role="dialog"
            aria-modal="true"
            aria-labelledby={title ? 'modal-title' : undefined}
            aria-describedby={description ? 'modal-description' : undefined}
            onKeyDown={handleKeyDown}
          >
            <div
              className={cn(
                'w-full bg-surface-elevated rounded-xl shadow-xl overflow-hidden',
                sizeStyles,
                className
              )}
            >
              {(title || description) && (
                <div className="px-6 py-4 border-b border-border-light flex items-start justify-between gap-4">
                  <div>
                    {title && (
                      <h2 id="modal-title" className="text-heading-md text-text-primary">
                        {title}
                      </h2>
                    )}
                    {description && (
                      <p id="modal-description" className="text-body-sm text-text-secondary mt-1">
                        {description}
                      </p>
                    )}
                  </div>
                  <button
                    onClick={onClose}
                    className="p-2 rounded-full text-text-muted hover:text-text-primary hover:bg-charcoal-100 transition-colors duration-fast focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
                    aria-label="Close modal"
                  >
                    <X className="w-5 h-5" aria-hidden="true" />
                  </button>
                </div>
              )}
              <div className="p-6 max-h-[calc(100vh-200px)] overflow-y-auto">
                {children}
              </div>
            </div>
          </motion.div>
        </Fragment>
      )}
    </AnimatePresence>
  );
}

export interface LightboxProps {
  isOpen: boolean;
  onClose: () => void;
  images: Array<{
    src: string;
    alt: string;
    width: number;
    height: number;
  }>;
  currentIndex: number;
  onNavigate: (direction: 'prev' | 'next') => void;
}

export function Lightbox({
  isOpen,
  onClose,
  images,
  currentIndex,
  onNavigate,
}: LightboxProps) {
  const currentImage = images[currentIndex];

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'Escape') onClose();
    if (e.key === 'ArrowLeft') onNavigate('prev');
    if (e.key === 'ArrowRight') onNavigate('next');
  };

  if (!isOpen || !currentImage) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="lightbox-overlay"
      onKeyDown={handleKeyDown}
      role="dialog"
      aria-modal="true"
      aria-label="Image gallery"
    >
      <button
        onClick={onClose}
        className="lightbox-close"
        aria-label="Close lightbox"
      >
        <X className="w-6 h-6" aria-hidden="true" />
      </button>

      <button
        onClick={() => onNavigate('prev')}
        className="lightbox-nav lightbox-prev"
        aria-label="Previous image"
        disabled={currentIndex === 0}
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
      </button>

      <motion.div
        key={currentIndex}
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
        className="lightbox-content"
      >
        <Image unoptimized
          src={currentImage.src}
          alt={currentImage.alt}
          className="lightbox-image"
          width={currentImage.width}
          height={currentImage.height}
        />
      </motion.div>

      <button
        onClick={() => onNavigate('next')}
        className="lightbox-nav lightbox-next"
        aria-label="Next image"
        disabled={currentIndex === images.length - 1}
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </button>

      <div className="lightbox-counter" aria-live="polite">
        {currentIndex + 1} / {images.length}
      </div>
    </motion.div>
  );
}

export interface ToastProps {
  id: string;
  type: 'success' | 'error' | 'info' | 'warning';
  title: string;
  message?: string;
  duration?: number;
  onClose: (id: string) => void;
  action?: {
    label: string;
    onClick: () => void;
  };
}

export function Toast({
  id,
  type,
  title,
  message,
  duration = 5000,
  onClose,
  action,
}: ToastProps) {
  const typeStyles = cn({
    'bg-success': type === 'success',
    'bg-error': type === 'error',
    'bg-charcoal-900': type === 'info' || type === 'warning',
  });

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 20, scale: 0.95 }}
      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
      className={cn('toast', typeStyles)}
      role="alert"
      aria-live="polite"
    >
      <div className="flex-1">
        <p className="font-medium text-body">{title}</p>
        {message && <p className="text-body-sm text-white/80 mt-0.5">{message}</p>}
      </div>
      {action && (
        <button
          onClick={action.onClick}
          className="px-3 py-1.5 text-caption font-medium uppercase tracking-wider bg-white/20 hover:bg-white/30 rounded transition-colors duration-fast"
        >
          {action.label}
        </button>
      )}
      <button
        onClick={() => onClose(id)}
        className="p-1 text-white/60 hover:text-white transition-colors duration-fast"
        aria-label="Dismiss notification"
      >
        <X className="w-4 h-4" aria-hidden="true" />
      </button>
    </motion.div>
  );
}