import type { Metadata } from 'next';
import { LOCALES, type SupportedLocale, getLocalizedPath, getTranslations } from '@/i18n/utils';

export const SITE_URL = process.env.SITE_URL || 'https://yearsdays.com';
export const LAUNCH_LANGS: SupportedLocale[] = ['en', 'es', 'pt'];

export interface BreadcrumbSchemaItem {
  label: string;
  href?: string;
}

export interface BuildMetadataOptions {
  title: string;
  description: string;
  lang: SupportedLocale;
  currentPath: string;
  alternateUrls?: Partial<Record<SupportedLocale, string>>;
  noindex?: boolean;
  nofollow?: boolean;
  enOnly?: boolean;
  ogType?: 'website' | 'article';
  keywords?: string[];
}

export function buildPageMetadata({
  title,
  description,
  lang,
  currentPath,
  alternateUrls,
  noindex = false,
  nofollow = false,
  enOnly = false,
  ogType = 'website',
  keywords,
}: BuildMetadataOptions): Metadata {
  const bcp47 = LOCALES[lang]?.bcp47 || 'en';
  const canonicalPath = alternateUrls?.[lang] || getLocalizedPath(currentPath, lang);
  const canonicalUrl = new URL(canonicalPath, SITE_URL).href;

  const languages: Record<string, string> = {};
  if (!noindex) {
    const langsToEmit = enOnly ? (['en'] as SupportedLocale[]) : LAUNCH_LANGS;
    for (const l of langsToEmit) {
      const pathForLang = alternateUrls?.[l] || getLocalizedPath(currentPath, l);
      languages[l] = new URL(pathForLang, SITE_URL).href;
    }
    const xDefaultPath = alternateUrls?.en || getLocalizedPath(currentPath, 'en');
    languages['x-default'] = new URL(xDefaultPath, SITE_URL).href;
  }

  return {
    title,
    description,
    keywords,
    robots: noindex
      ? {
          index: false,
          follow: !nofollow,
        }
      : {
          index: true,
          follow: true,
          'max-image-preview': 'large',
          'max-snippet': -1,
          'max-video-preview': -1,
        },
    alternates: noindex
      ? undefined
      : {
          canonical: canonicalUrl,
          languages,
        },
    openGraph: {
      title,
      description,
      url: noindex ? undefined : canonicalUrl,
      type: ogType,
      locale: bcp47.replace('-', '_'),
      siteName: 'YearsDays',
      images: [
        {
          url: `${SITE_URL}/og/og-${lang}.svg`,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [`${SITE_URL}/og/og-${lang}.svg`],
    },
  };
}

export interface BuildJsonLdOptions {
  title: string;
  description: string;
  lang: SupportedLocale;
  currentPath: string;
  alternateUrls?: Partial<Record<SupportedLocale, string>>;
  pageType?: 'home' | 'calculator' | 'webpage' | 'article' | '404';
  noindex?: boolean;
  breadcrumbs?: BreadcrumbSchemaItem[];
  extraSchemas?: Record<string, unknown>[];
}

export function buildJsonLd({
  title,
  description,
  lang,
  currentPath,
  alternateUrls,
  pageType = 'webpage',
  noindex = false,
  breadcrumbs,
  extraSchemas = [],
}: BuildJsonLdOptions): Record<string, unknown>[] {
  const canonicalPath = alternateUrls?.[lang] || getLocalizedPath(currentPath, lang);
  const canonicalUrl = new URL(canonicalPath, SITE_URL).href;
  const t = getTranslations(lang);
  const schemas: Record<string, unknown>[] = [];

  if (pageType === 'home') {
    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: 'YearsDays',
      alternateName: 'YearsDays - Age & Date Calculator',
      url: canonicalUrl,
      inLanguage: lang,
    });
    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: 'YearsDays',
      url: SITE_URL,
      logo: `${SITE_URL}/favicon.svg`,
      contactPoint: {
        '@type': 'ContactPoint',
        email: 'support@yearsdays.info',
        contactType: 'customer support',
      },
    });
  }

  if (pageType === 'home' || pageType === 'calculator') {
    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'WebApplication',
      name: title,
      url: canonicalUrl,
      applicationCategory: 'UtilityApplication',
      operatingSystem: 'Web Browser',
      isAccessibleForFree: true,
      inLanguage: lang,
      description,
      featureList: [
        'Calculate exact chronological age in years, months, days, hours, and minutes',
        'Handle leap years, century boundaries, and February 29 birthdays',
        '100% client-side calculation with zero server data storage',
        'Supports target cutoff dates, days alive, and milestone tracking',
      ],
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'USD',
      },
    });
  }

  if (pageType === 'webpage' || pageType === 'article') {
    schemas.push({
      '@context': 'https://schema.org',
      '@type': pageType === 'article' ? 'Article' : 'WebPage',
      ...(pageType === 'article'
        ? {
            headline: title,
            author: { '@type': 'Organization', name: 'YearsDays Editorial Team', url: SITE_URL },
            publisher: { '@type': 'Organization', name: 'YearsDays', url: SITE_URL },
            mainEntityOfPage: canonicalUrl,
          }
        : {
            name: title,
          }),
      url: canonicalUrl,
      inLanguage: lang,
      description,
      isPartOf: {
        '@type': 'WebSite',
        name: 'YearsDays',
        url: SITE_URL,
      },
    });
  }

  if (!noindex && breadcrumbs && breadcrumbs.length > 0) {
    const homePath = getLocalizedPath('', lang);
    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: t.nav.home,
          item: new URL(homePath, SITE_URL).href,
        },
        ...breadcrumbs.map((item, idx) => ({
          '@type': 'ListItem',
          position: idx + 2,
          name: item.label,
          item: new URL(item.href || canonicalPath, SITE_URL).href,
        })),
      ],
    });
  }

  for (const extra of extraSchemas) {
    schemas.push(extra);
  }

  return schemas;
}
