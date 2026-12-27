import type { MetadataRoute } from 'next';

const BASE_URL = 'https://launchstack.in';

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  const routes: Array<{
    path: string;
    changeFrequency: MetadataRoute.Sitemap[number]['changeFrequency'];
    priority: number;
  }> = [
    { path: '', changeFrequency: 'weekly', priority: 1.0 },
    { path: '/products', changeFrequency: 'monthly', priority: 0.9 },
    { path: '/dental-os', changeFrequency: 'monthly', priority: 0.9 },
    { path: '/school-os', changeFrequency: 'monthly', priority: 0.9 },
    { path: '/ugc-ads', changeFrequency: 'weekly', priority: 0.95 },
    { path: '/creative-services', changeFrequency: 'monthly', priority: 0.85 },
    { path: '/about', changeFrequency: 'monthly', priority: 0.75 },
    { path: '/contact', changeFrequency: 'monthly', priority: 0.8 },
    { path: '/booking', changeFrequency: 'monthly', priority: 0.75 },
  ];

  return routes.map((route) => ({
    url: `${BASE_URL}${route.path}`,
    lastModified,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
