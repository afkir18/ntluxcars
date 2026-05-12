import { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/agency/', '/admin/', '/api/'],
    },
    sitemap: 'https://ntluxcars.com/sitemap.xml',
  };
}
