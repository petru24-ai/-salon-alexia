import type { MetadataRoute } from 'next';

const baseUrl = 'https://salonalexiafalticeni.ro';
const lastModified = new Date('2026-07-22');

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    '',
    '/servicii',
    '/servicii/salon',
    '/servicii/catering',
    '/galerie',
    '/contact',
    '/termeni-si-conditii',
    '/politica-cookies',
    '/acord-prelucrare-date',
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified,
    changeFrequency: route === '' ? 'weekly' : 'monthly',
    priority: route === '' ? 1 : route.includes('servicii') || route === '/contact' ? 0.8 : 0.6,
  }));
}
