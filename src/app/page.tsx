import {
  Hero,
  Services,
  PopularServices,
  BridalExperiences,
  HairCareStudio,
  SkinBeautyRituals,
  NailArtExtensions,
  Gallery,
  Studio,
  Testimonials,
  Booking,
  Contact,
} from '@/components/sections';
import { Header, Footer } from '@/components/layout';

export default function HomePage() {
  return (
    <>
      <Header />
      <main id="main-content" className="min-h-screen">
        <Hero
          backgroundImage={{
            src: '/images/hero/bridal-hero.jpg',
            alt: 'DreamGirl Makeup Studio - Bridal makeup artistry',
            width: 1920,
            height: 1080,
          }}
        />
        <Services />
        <PopularServices />
        <BridalExperiences />
        <HairCareStudio />
        <SkinBeautyRituals />
        <NailArtExtensions />
        <Gallery />
        <Studio />
        <Testimonials />
        <Booking />
        <Contact />
      </main>
      <Footer />
    </>
  );
}