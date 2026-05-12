import { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://ntluxcars.com';

  const routes = [
    '',
    '/cars',
    '/cities',
    '/cities/marrakech',
    '/cities/casablanca',
    '/cities/agadir',
    '/cities/tangier',
    '/cities/rabat',
    '/cities/fes',
    '/about',
    '/contact',
    '/faq',
    '/auth',
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: 'daily',
    priority: route === '' ? 1 : 0.8,
  }));
}
