const studioImages = "/images/studio";

export const showcasePhotos = [
  { src: `${studioImages}/bridal-portrait.webp`, label: "Bridal Makeup", slug: "makeup", alt: "Indian bridal portrait with gold jewellery and a red veil" },
  { src: `${studioImages}/service-hair.webp`, label: "Hair Care", slug: "hair", alt: "Long layered waves photographed at a salon styling station" },
  { src: `${studioImages}/service-facial.webp`, label: "Skin & Face", slug: "skin", alt: "Beautician applying a clay face mask" },
] as const;

export const bentoServices = [
  { ...showcasePhotos[0], label: "All Types of Makeup" },
  { ...showcasePhotos[1], label: "Hair & Care" },
  { ...showcasePhotos[2], label: "Skin & Face" },
  { src: `${studioImages}/polish-wall.webp`, label: "Nails & Other Services", slug: "nails", alt: "Rows of colourful nail polishes on an arched shelf" },
] as const;

export const featuredServices = [
  { label: "Gel Extensions", detail: "Classic Manicure", src: `${studioImages}/service-gel.webp`, alt: "Glossy nude manicure inspiration" },
  { label: "Custom Nail Art", detail: "White swirl design", src: `${studioImages}/swirl-nail-art.webp`, alt: "Almond nails with white swirl nail art" },
  { label: "Luxury Studio", detail: "Pedicure & Salon Lounge", src: `${studioImages}/salon-lounge.webp`, alt: "Salon lounge with arched shelves and manicure stations" },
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
