import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { pageMetadata } from '../seo';
import { studioInstagram } from '../studio-links';
import { galleryPhotos, transformationPhoto } from '../studio-photos';
import '../services/detail.css';

export const metadata = pageMetadata(
  'Bridal Makeup Transformations & Salon Gallery in Mathura',
  'Explore makeup transformations and find bridal makeup, nail artistry, hair styling and facial inspiration before your Mathura salon visit.',
  '/gallery',
);

export default function GalleryPage() {
  return (
    <main className="studio-inner studio-detail">
      <header className="studio-detail-heading">
        <h1>Gallery &amp; Transformations</h1>
        <p>A side-by-side makeup transformation, followed by reference photographs for bridal makeup, nails, hair and skincare.</p>
      </header>
      <section className="studio-gallery-feature" aria-labelledby="gallery-transformation">
        <figure className="studio-detail-media gallery-transform-media">
          <Image src={transformationPhoto} alt="Side-by-side portraits before and after a glam makeup look"
            width={736} height={920} sizes="(max-width: 767px) 100vw, 40vw" />
          <span className="gallery-before" aria-hidden="true">Before</span>
          <span className="gallery-after" aria-hidden="true">After</span>
        </figure>
        <div className="studio-detail-service-copy">
          <h2 id="gallery-transformation">Before &amp; After: Occasion Makeup</h2>
          <p>The comparison shows the change in eye definition, complexion and lip colour. Bring a reference like this to discuss the finish you want with your artist.</p>
          <a href={studioInstagram} className="studio-detail-textlink">Studio work on Instagram <ArrowUpRight size={18} aria-hidden="true" /></a>
        </div>
      </section>
      <section className="studio-detail-content" aria-labelledby="gallery-inspiration">
        <h2 id="gallery-inspiration">Salon Inspiration</h2>
        <p>Editorial references only. The photos below are not portraits of our clients or examples of our work.</p>
        <div className="studio-gallery-route-grid">
          {galleryPhotos.map(({ src, label, alt }) => (
            <figure key={src}>
              <div className="studio-detail-media gallery-route-media">
                <Image src={src} alt={alt} fill sizes="(max-width: 767px) 47vw, 24vw" />
              </div>
              <figcaption><strong>{label}</strong></figcaption>
            </figure>
          ))}
        </div>
        <Link href="/booking" className="studio-button">Plan an appointment <ArrowRight size={18} aria-hidden="true" /></Link>
      </section>
    </main>
  );
}
