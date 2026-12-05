# Dream Girl Makeup & Studio

A mobile-first Next.js salon website for Dream Girl Makeup & Studio near New Bus Stand, Mathura. It includes a service catalogue, gallery, contact details, and an appointment planner with WhatsApp handoff.

## Run locally

```bash
npm ci
npm run dev
```

Open `http://localhost:3000`. Use `npm run build` for a production build and `npm start` to serve it.

## Deployment

- Set `SITE_URL` to the verified public production origin if needed. Otherwise the site uses Vercel’s project production URL when provided, then the studio’s custom domain as a fallback.
- Home, Services, Gallery, About, Booking, Terms, and Privacy each have metadata and canonical URLs. Sitemap, robots, and BeautySalon structured data are generated from the shared site configuration.
- The booking form prepares a review on the device. It does not reserve times. Opening WhatsApp prepares a message; visitors decide whether to send it, and the studio confirms availability and price.
- User-supplied portfolio photos and licensed inspiration photos are served locally. Stock photo credits are documented below. Keep asset permissions and sources when replacing an image.
- Social platforms use the static 1200 × 630 image at `/og-preview.png`. After rebranding, regenerate with the script under `scripts/` and verify cached previews independently.

### Editorial photography and review sources

The bridal portrait and salon lounge hero slides are adapted from supplied studio assets;
the other hero slides and the salon-inspiration gallery are illustrative licensed photography,
not representations of this studio or its customers. Photos were cropped and optimised locally.

- Shantanu Kumar, [Face of Bride](https://www.pexels.com/photo/face-of-bride-18478116/)
- Max Vakhtbovych, [Photo of the Interior of a Salon](https://www.pexels.com/photo/photo-of-the-interior-of-a-salon-7750108/)
- cottonbro studio, [Photo of a Woman's Hands](https://www.pexels.com/photo/photo-of-a-woman-s-hands-6941115/)
- RDNE Stock project, [Botanical skincare still life](https://www.pexels.com/photo/healthy-nature-fashion-love-6724305/)

These photos are distributed under the [Pexels license](https://www.pexels.com/legal-pages/license/).
The selected review cards are short summaries, not direct quotes. They are based on the studio's
[public review listing](https://www.top-rated.online/cities/Mathura/place/p/14289774/DreamGirl%2BMakeup%2BStudio%2B%7C%2BLuxury%2BSalon%2B%7C%2BBest%2BCelebrity%2BSignature%2BMakeup)
and [WedMeGood](https://www.wedmegood.com/profile/Dream-Girl-Makeup-Studio-3077957).
No reviewer location is inferred from where a service was provided.
