import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import InfoPageView from '@/components/InfoPageView';
import { englishInfoPages } from '@/content/infoPagesData';
import { getTranslations, type SupportedLocale } from '@/i18n/utils';
import { buildPageMetadata, LAUNCH_LANGS } from '@/lib/seo';

const INFO_SLUGS = ['about', 'contact', 'cookies', 'methodology', 'privacy', 'terms', 'updates'] as const;

const localizedMeta: Record<string, Record<string, { title: string; description: string }>> = {
  about: {
    es: {
      title: 'Quiénes Somos - YearsDays',
      description:
        'Conoce YearsDays, una plataforma privada de cálculo de edad y fechas basada en matemáticas exactas de calendario sin almacenar datos.',
    },
    pt: {
      title: 'Sobre Nós - YearsDays',
      description:
        'Conheça o YearsDays, uma plataforma privada de cálculo de idade e datas baseada em matemática exata de calendário sem armazenar dados.',
    },
  },
  methodology: {
    es: {
      title: 'Metodología Editorial y Matemática - Calculadora de Edad',
      description:
        'Nuestra metodología cronológica rigurosa, algoritmos de préstamo de calendario, reglas de años bisiestos y estándares UTC.',
    },
    pt: {
      title: 'Metodologia Editorial e Matemática - Calculadora de Idade',
      description:
        'Nossa metodologia cronológica rigorosa, algoritmos de empréstimo de calendário, regras de anos bissextos e padrões UTC.',
    },
  },
};

export function generateStaticParams() {
  const params: { lang: string; info: string }[] = [];
  for (const lang of LAUNCH_LANGS.filter((l) => l !== 'en')) {
    for (const info of INFO_SLUGS) {
      params.push({ lang, info });
    }
  }
  return params;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string; info: string }>;
}): Promise<Metadata> {
  const { lang: rawLang, info } = await params;
  if (
    !LAUNCH_LANGS.includes(rawLang as SupportedLocale) ||
    rawLang === 'en' ||
    !INFO_SLUGS.includes(info as (typeof INFO_SLUGS)[number])
  ) {
    return {};
  }
  const lang = rawLang as SupportedLocale;
  const enPage = englishInfoPages[info];
  const t = getTranslations(lang);
  const meta = localizedMeta[info]?.[lang];
  const title = meta?.title || `${t.nav[info as keyof typeof t.nav] || enPage.title} - YearsDays`;
  const description = meta?.description || enPage.description;

  return buildPageMetadata({
    title,
    description,
    lang,
    currentPath: `/${lang}/${info}/`,
    noindex: enPage.noindex,
  });
}

export default async function LocalizedInfoPage({
  params,
}: {
  params: Promise<{ lang: string; info: string }>;
}) {
  const { lang: rawLang, info } = await params;
  if (
    !LAUNCH_LANGS.includes(rawLang as SupportedLocale) ||
    rawLang === 'en' ||
    !INFO_SLUGS.includes(info as (typeof INFO_SLUGS)[number])
  ) {
    notFound();
  }
  const lang = rawLang as SupportedLocale;
  const t = getTranslations(lang);
  const enPage = englishInfoPages[info];
  const meta = localizedMeta[info]?.[lang];

  return (
    <InfoPageView
      slug={info}
      lang={lang}
      titleOverride={meta?.title || `${t.nav[info as keyof typeof t.nav] || enPage.title} - YearsDays`}
      descriptionOverride={meta?.description || enPage.description}
    />
  );
}
