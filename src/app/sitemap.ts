import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/seo';

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date('2026-12-28T00:00:00.000Z');

  const multilingualGroups: {
    urls: { en: string; es: string; pt: string };
    priority: number;
    changeFrequency: 'weekly' | 'monthly';
  }[] = [
    {
      urls: { en: '/', es: '/es/', pt: '/pt/' },
      priority: 1.0,
      changeFrequency: 'weekly',
    },
    {
      urls: {
        en: '/age-on-a-date/',
        es: '/es/edad-en-una-fecha/',
        pt: '/pt/idade-em-uma-data/',
      },
      priority: 0.9,
      changeFrequency: 'weekly',
    },
    {
      urls: {
        en: '/days-alive/',
        es: '/es/dias-de-vida/',
        pt: '/pt/dias-de-vida/',
      },
      priority: 0.9,
      changeFrequency: 'weekly',
    },
    {
      urls: { en: '/tools/', es: '/es/tools/', pt: '/pt/tools/' },
      priority: 0.85,
      changeFrequency: 'weekly',
    },
    {
      urls: {
        en: '/tools/days-between-dates/',
        es: '/es/tools/days-between-dates/',
        pt: '/pt/tools/days-between-dates/',
      },
      priority: 0.85,
      changeFrequency: 'weekly',
    },
    {
      urls: {
        en: '/tools/add-subtract-days/',
        es: '/es/tools/add-subtract-days/',
        pt: '/pt/tools/add-subtract-days/',
      },
      priority: 0.85,
      changeFrequency: 'weekly',
    },
    {
      urls: {
        en: '/tools/birthday-countdown/',
        es: '/es/tools/birthday-countdown/',
        pt: '/pt/tools/birthday-countdown/',
      },
      priority: 0.85,
      changeFrequency: 'weekly',
    },
    {
      urls: {
        en: '/tools/half-birthday/',
        es: '/es/tools/half-birthday/',
        pt: '/pt/tools/half-birthday/',
      },
      priority: 0.8,
      changeFrequency: 'monthly',
    },
    {
      urls: {
        en: '/tools/pet-age/',
        es: '/es/tools/pet-age/',
        pt: '/pt/tools/pet-age/',
      },
      priority: 0.85,
      changeFrequency: 'monthly',
    },
    {
      urls: { en: '/about/', es: '/es/about/', pt: '/pt/about/' },
      priority: 0.5,
      changeFrequency: 'monthly',
    },
    {
      urls: { en: '/methodology/', es: '/es/methodology/', pt: '/pt/methodology/' },
      priority: 0.6,
      changeFrequency: 'monthly',
    },
  ];

  const entries: MetadataRoute.Sitemap = [];

  for (const group of multilingualGroups) {
    const languages = {
      en: `${SITE_URL}${group.urls.en}`,
      es: `${SITE_URL}${group.urls.es}`,
      pt: `${SITE_URL}${group.urls.pt}`,
      'x-default': `${SITE_URL}${group.urls.en}`,
    };

    for (const path of [group.urls.en, group.urls.es, group.urls.pt]) {
      entries.push({
        url: `${SITE_URL}${path}`,
        lastModified,
        changeFrequency: group.changeFrequency,
        priority: group.priority,
        alternates: { languages },
      });
    }
  }

  const blogPaths = [
    '/blog/',
    '/blog/10000-days-old-milestone/',
    '/blog/how-to-calculate-age-for-exam-cutoff/',
    '/blog/how-to-calculate-age-in-excel/',
    '/blog/leap-year-birthday-february-29-rules/',
  ];

  for (const path of blogPaths) {
    entries.push({
      url: `${SITE_URL}${path}`,
      lastModified,
      changeFrequency: 'monthly',
      priority: path === '/blog/' ? 0.8 : 0.75,
    });
  }

  return entries;
}
