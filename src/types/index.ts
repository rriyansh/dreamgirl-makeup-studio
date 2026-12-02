// Core types for DreamGirl Makeup Studio website

export interface Service {
  id: string;
  name: string;
  slug: string;
  category: ServiceCategory;
  shortDescription: string;
  fullDescription: string;
  features: string[];
  image: ServiceImage;
  gallery?: ServiceImage[];
  pricing: PricingInfo;
  duration: string;
  isPopular: boolean;
  isBridal: boolean;
  seo: SEOData;
}

export interface ServiceCategory {
  id: string;
  name: string;
  slug: string;
  description: string;
  image: ServiceImage;
  services: string[]; // Service IDs
  order: number;
  isFeatured: boolean;
}

export interface ServiceImage {
  src: string;
  alt: string;
  width: number;
  height: number;
  placeholder?: string; // Base64 blur placeholder
}

export interface PricingInfo {
  type: 'enquiry' | 'fixed' | 'range';
  value?: number;
  min?: number;
  max?: number;
  currency: 'INR';
  note?: string;
}

export interface SEOData {
  title: string;
  description: string;
  ogImage?: string;
  keywords?: string[];
}

export interface Testimonial {
  id: string;
  clientName: string;
  location: string;
  service: string;
  rating: number;
  text: string;
  date: string; // ISO date
  verified: boolean;
  image?: ServiceImage;
}

export interface GalleryImage {
  id: string;
  src: string;
  alt: string;
  width: number;
  height: number;
  category: GalleryCategory;
  tags: string[];
  date: string;
  placeholder?: string;
}

export type GalleryCategory =
  | 'bridal'
  | 'engagement'
  | 'reception'
  | 'party'
  | 'hair'
  | 'skin'
  | 'nails'
  | 'transformations';

export interface StudioImage {
  id: string;
  src: string;
  alt: string;
  width: number;
  height: number;
  area: StudioArea;
  placeholder?: string;
}

export type StudioArea =
  | 'reception'
  | 'makeup-station'
  | 'hair-station'
  | 'skin-room'
  | 'nail-bar'
  | 'waiting-area'
  | 'exterior'
  | 'products';

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  image: ServiceImage;
  specialties: string[];
  experience: string;
  social?: SocialLinks;
}

export interface SocialLinks {
  instagram?: string;
  facebook?: string;
  youtube?: string;
  linkedin?: string;
}

export interface ContactInfo {
  address: Address;
  phone: string;
  whatsapp: string;
  email: string;
  hours: OpeningHours[];
  social: SocialLinks;
  mapEmbedUrl?: string;
}

export interface Address {
  street: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
  formatted: string;
}

export interface OpeningHours {
  day: string;
  open: string;
  close: string;
  isClosed: boolean;
}

export interface BookingFormData {
  fullName: string;
  phone: string;
  whatsapp?: string;
  serviceId: string;
  preferredDate: string;
  preferredTime?: string;
  message?: string;
  consent: boolean;
}

export interface BookingFormErrors {
  fullName?: string;
  phone?: string;
  whatsapp?: string;
  serviceId?: string;
  preferredDate?: string;
  consent?: string;
}

export interface NavItem {
  label: string;
  href: string;
  children?: NavItem[];
}

export interface FooterLink {
  label: string;
  href: string;
}

export interface FooterSection {
  title: string;
  links: FooterLink[];
}

export interface SiteConfig {
  name: string;
  tagline: string;
  description: string;
  url: string;
  ogImage: string;
  contact: ContactInfo;
  foundedYear: number;
  keywords: string[];
}

// Animation types
export interface ScrollAnimationConfig {
  trigger: string;
  start?: string;
  end?: string;
  scrub?: boolean | number;
  markers?: boolean;
  onEnter?: () => void;
  onLeave?: () => void;
  onEnterBack?: () => void;
  onLeaveBack?: () => void;
}

export interface TextRevealConfig {
  type: 'word' | 'line' | 'char';
  delay?: number;
  stagger?: number;
  duration?: number;
  ease?: string;
}

// Component prop types
export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'whatsapp';
  size?: 'sm' | 'md' | 'lg';
  loading?: boolean;
  icon?: React.ReactNode;
  iconPosition?: 'left' | 'right';
  magnetic?: boolean;
}

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'hover' | 'elevated';
  padding?: 'none' | 'sm' | 'md' | 'lg';
}

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  hint?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

export interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  error?: string;
  hint?: string;
  options: SelectOption[];
  placeholder?: string;
}

export interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
  hint?: string;
  rows?: number;
}

export interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  description?: string;
  children: React.ReactNode;
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'full';
  closeOnOverlayClick?: boolean;
  closeOnEscape?: boolean;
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

export interface LightboxProps {
  isOpen: boolean;
  onClose: () => void;
  images: GalleryImage[];
  currentIndex: number;
  onNavigate: (direction: 'prev' | 'next') => void;
}

export interface CarouselProps<T> {
  items: T[];
  renderItem: (item: T, index: number) => React.ReactNode;
  itemsPerView?: number | { base: number; md: number; lg: number; xl: number };
  gap?: number;
  loop?: boolean;
  autoplay?: boolean;
  autoplayDelay?: number;
  showArrows?: boolean;
  showDots?: boolean;
  className?: string;
}

// API Response types
export interface APIResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

// Structured Data types
export interface LocalBusinessSchema {
  '@context': 'https://schema.org';
  '@type': 'LocalBusiness';
  name: string;
  description: string;
  url: string;
  telephone: string;
  address: {
    '@type': 'PostalAddress';
    streetAddress: string;
    addressLocality: string;
    addressRegion: string;
    postalCode: string;
    addressCountry: string;
  };
  geo: {
    '@type': 'GeoCoordinates';
    latitude: number;
    longitude: number;
  };
  openingHoursSpecification: Array<{
    '@type': 'OpeningHoursSpecification';
    dayOfWeek: string[];
    opens: string;
    closes: string;
  }>;
  priceRange: string;
  currenciesAccepted: string;
  paymentAccepted: string;
  areaServed: string;
  image: string[];
  sameAs: string[];
}

export interface ServiceSchema {
  '@context': 'https://schema.org';
  '@type': 'Service';
  name: string;
  description: string;
  provider: {
    '@type': 'LocalBusiness';
    name: string;
  };
  areaServed: string;
  serviceType: string;
  offers: {
    '@type': 'Offer';
    priceCurrency: string;
    availability: string;
  };
}

export interface FAQSchema {
  '@context': 'https://schema.org';
  '@type': 'FAQPage';
  mainEntity: Array<{
    '@type': 'Question';
    name: string;
    acceptedAnswer: {
      '@type': 'Answer';
      text: string;
    };
  }>;
}

export interface BreadcrumbSchema {
  '@context': 'https://schema.org';
  '@type': 'BreadcrumbList';
  itemListElement: Array<{
    '@type': 'ListItem';
    position: number;
    name: string;
    item: string;
  }>;
}

// Utility types
export type WithChildren<P = {}> = P & { children?: React.ReactNode };
export type Optional<T, K extends keyof T> = Omit<T, K> & Partial<Pick<T, K>>;
export type RequiredFields<T, K extends keyof T> = T & Required<Pick<T, K>>;