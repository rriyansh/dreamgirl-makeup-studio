# Dream Girl Makeup & Studio

A mobile-first Next.js salon website for Dream Girl Makeup & Studio near New Bus Stand, Mathura. It includes a service catalogue, gallery, contact details, and an appointment planner with phone confirmation.

## Run locally

```bash
npm ci
npm run dev
```

Open `http://localhost:3000`. Use `npm run build` for a production build and `npm start` to serve it.

## Deployment

- Set `SITE_URL` to the verified public production origin if needed. Otherwise the site uses Vercel’s project production URL when provided, then the studio’s custom domain as a fallback.
- Home, Services, Gallery, About, Booking, Terms, and Privacy each have metadata and canonical URLs. Sitemap, robots, and BeautySalon structured data are generated from the shared site configuration.
- The booking form prepares a review on the device. It does not submit personal data or reserve times. Visitors call the studio to confirm availability and price.
- User-supplied portfolio photos and licensed inspiration photos are served locally. Stock photo credits are displayed in the gallery. Keep asset permissions and sources when replacing an image.
- Social platforms use the static 1200 × 630 image at `/og-preview.png`. After rebranding, regenerate with the script under `scripts/` and verify cached previews independently.
