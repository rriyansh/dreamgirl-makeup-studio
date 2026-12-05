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
  { label: "Gel Extensions", detail: "Nude manicure inspiration", src: `${studioImages}/editorial-nude.webp`, alt: "Nude manicure on hands resting against white linen" },
  { label: "Custom Nail Art", detail: "White swirl design", src: `${studioImages}/swirl-nail-art.webp`, alt: "Almond nails with white swirl nail art" },
  { label: "Luxury Studio", detail: "Pedicure & Salon Lounge", src: `${studioImages}/salon-lounge.webp`, alt: "Salon lounge with arched shelves and manicure stations" },
] as const;

export const transformationPhoto = `${studioImages}/makeup-transformation.webp`;

export const galleryPhotos = [
  {
    src: `${studioImages}/editorial-nude.webp`,
    label: "Nude Manicure",
    alt: "Soft nude manicure photographed against white linen",
    photographer: "cottonbro studio",
    source: "https://www.pexels.com/photo/photo-of-a-woman-s-hands-6941115/",
  },
  {
    src: `${studioImages}/editorial-bridal.webp`,
    label: "Bridal Makeup",
    alt: "Close-up of Indian bridal eye makeup and gold jewellery",
    photographer: "Shantanu Kumar",
    source: "https://www.pexels.com/photo/face-of-bride-18478116/",
  },
  {
    src: `${studioImages}/editorial-interior.webp`,
    label: "Salon Interiors",
    alt: "Salon styling chairs beside a row of round mirrors",
    photographer: "Max Vakhtbovych",
    source: "https://www.pexels.com/photo/photo-of-the-interior-of-a-salon-7750108/",
  },
  {
    src: `${studioImages}/editorial-botanical.webp`,
    label: "Botanical Skincare",
    alt: "Skincare oils and cream arranged with eucalyptus leaves",
    photographer: "RDNE Stock project",
    source: "https://www.pexels.com/photo/healthy-nature-fashion-love-6724305/",
  },
] as const;
