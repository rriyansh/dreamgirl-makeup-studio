const studioImages = "/images/studio";

export const showcasePhotos = [
  { src: `${studioImages}/bridal-portrait.webp`, label: "Bridal Makeup", slug: "makeup" },
  { src: "/images/gallery/image2.jpg", label: "Hair Care", slug: "hair" },
  { src: "/images/gallery/image8.jpg", label: "Skin & Face", slug: "skin" },
] as const;

export const featuredServices = [
  { label: "Gel Extensions", detail: "Classic Manicure", src: null },
  { label: "Custom Nail Art", detail: "White swirl design", src: `${studioImages}/swirl-nail-art.webp` },
  { label: "Luxury Studio", detail: "Pedicure & Salon Lounge", src: `${studioImages}/salon-lounge.webp` },
] as const;

export const transformationPhoto = `${studioImages}/makeup-transformation.webp`;

export const galleryPhotos = [
  {
    src: `${studioImages}/gallery-gel-nails.webp`,
    label: "Gel Nails",
    alt: "Nail artist applying gel polish",
    photographer: "Mariia Belinska",
    source: "https://www.pexels.com/photo/close-up-of-nail-gel-application-process-30294770/",
  },
  {
    src: `${studioImages}/gallery-bridal-makeup.webp`,
    label: "Bridal Makeup",
    alt: "Makeup artist working with a bride",
    photographer: "Fahad Puthawala",
    source: "https://www.pexels.com/photo/professional-makeup-artist-applying-bridal-makeup-34025154/",
  },
  {
    src: `${studioImages}/gallery-hair-styling.webp`,
    label: "Hair Styling",
    alt: "Hair stylist blow-drying a client's hair",
    photographer: "Daniil Kondrashin",
    source: "https://www.pexels.com/photo/a-woman-at-a-hairdresser-14615063/",
  },
  {
    src: `${studioImages}/gallery-facial-treatment.webp`,
    label: "Facial Treatment",
    alt: "Beautician applying a clay face mask",
    photographer: "Denys Mikhalevych",
    source: "https://www.pexels.com/photo/beautician-covering-woman-face-with-white-cosmetic-clay-12115017/",
  },
] as const;
