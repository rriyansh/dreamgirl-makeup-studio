import { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/api/', '/_next/', '/static/', '/*.json$'],
    },
    sitemap: 'https://dreamgirlmakeupstudio.com/sitemap.xml',
    host: 'https://dreamgirlmakeupstudio.com',
  };
}