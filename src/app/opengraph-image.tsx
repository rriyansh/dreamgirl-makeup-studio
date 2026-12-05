import { ImageResponse } from 'next/og';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';

export const alt = 'Dream Girl Makeup Studio and Luxury Salon in Mathura';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default async function OpenGraphImage() {
  const logo = await readFile(join(process.cwd(), 'public/media/dream-girl-logo.png'));
  return new ImageResponse(
    <div style={{ width: '100%', height: '100%', display: 'flex', padding: 35,
      background: 'linear-gradient(125deg, #f8ebef 10%, #fffaf1 62%, #cbd9eb)' }}>
      <div style={{ width: '100%', display: 'flex', alignItems: 'center',
        padding: '55px 65px', border: '2px solid #b18d5b', borderRadius: 20, gap: 45 }}>
        <div style={{ display: 'flex', flexDirection: 'column', flex: 1, color: '#42273a' }}>
          <div style={{ fontSize: 25, letterSpacing: 5, color: '#7f5a30' }}>MATHURA · BEAUTY &amp; BRIDAL</div>
          <div style={{ display: 'flex', fontSize: 73, fontWeight: 700, lineHeight: 1.1, marginTop: 18 }}>Dream Girl Studio</div>
          <div style={{ display: 'flex', fontSize: 42, marginTop: 10 }}>Makeup &amp; Luxury Salon</div>
          <div style={{ display: 'flex', fontSize: 25, marginTop: 30, color: '#87536a' }}>Bridal · Hair · Skin · Nails</div>
        </div>
        {/* ImageResponse renders the brand mark directly into the PNG. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img alt="" width="290" height="262" src={`data:image/png;base64,${logo.toString('base64')}`} />
      </div>
    </div>,
    size,
  );
}
