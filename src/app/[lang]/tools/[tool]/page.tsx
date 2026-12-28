import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import PageShell from '@/components/PageShell';
import Breadcrumbs from '@/components/Breadcrumbs';
import ToolsHub from '@/components/ToolsHub';
import DaysBetweenCalculator from '@/components/tools/DaysBetweenCalculator';
import AddSubtractCalculator from '@/components/tools/AddSubtractCalculator';
import BirthdayCountdownCalculator from '@/components/tools/BirthdayCountdownCalculator';
import HalfBirthdayCalculator from '@/components/tools/HalfBirthdayCalculator';
import PetAgeCalculator from '@/components/tools/PetAgeCalculator';
import { getTranslations, type SupportedLocale } from '@/i18n/utils';
import { localizedToolsContent } from '@/content/localizedToolsData';
import { buildJsonLd, buildPageMetadata, LAUNCH_LANGS } from '@/lib/seo';

const TOOLS = [
  'days-between-dates',
  'add-subtract-days',
  'birthday-countdown',
  'half-birthday',
  'pet-age',
] as const;

export function generateStaticParams() {
  const params: { lang: string; tool: string }[] = [];
  for (const lang of LAUNCH_LANGS.filter((l) => l !== 'en')) {
    for (const tool of TOOLS) {
      params.push({ lang, tool });
    }
  }
  return params;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string; tool: string }>;
}): Promise<Metadata> {
  const { lang: rawLang, tool } = await params;
  if (
    !LAUNCH_LANGS.includes(rawLang as SupportedLocale) ||
    rawLang === 'en' ||
    !TOOLS.includes(tool as (typeof TOOLS)[number])
  ) {
    return {};
  }
  const lang = rawLang as SupportedLocale;
  const toolData = localizedToolsContent[tool]?.[lang] || localizedToolsContent[tool]?.es;
  if (!toolData) return {};

  return buildPageMetadata({
    title: toolData.title,
    description: toolData.description,
    lang,
    currentPath: `/${lang}/tools/${tool}/`,
  });
}

export default async function LocalizedToolPage({
  params,
}: {
  params: Promise<{ lang: string; tool: string }>;
}) {
  const { lang: rawLang, tool } = await params;
  if (
    !LAUNCH_LANGS.includes(rawLang as SupportedLocale) ||
    rawLang === 'en' ||
    !TOOLS.includes(tool as (typeof TOOLS)[number])
  ) {
    notFound();
  }
  const lang = rawLang as SupportedLocale;
  const t = getTranslations(lang);
  const toolData = localizedToolsContent[tool]?.[lang] || localizedToolsContent[tool]?.es;
  if (!toolData) notFound();

  const faqJsonLd =
    toolData.faqs.length > 0
      ? {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: toolData.faqs.map((item) => ({
            '@type': 'Question',
            name: item.q,
            acceptedAnswer: { '@type': 'Answer', text: item.a },
          })),
        }
      : undefined;

  const breadcrumbs = [{ label: t.nav.tools, href: `/${lang}/tools/` }, { label: toolData.heading }];
  const schemas = buildJsonLd({
    title: toolData.title,
    description: toolData.description,
    lang,
    currentPath: `/${lang}/tools/${tool}/`,
    pageType: 'calculator',
    breadcrumbs,
    extraSchemas: faqJsonLd ? [faqJsonLd] : [],
  });

  return (
    <PageShell lang={lang} currentPath={`/${lang}/tools/${tool}/`} schemas={schemas}>
      <div className="space-y-10">
        <Breadcrumbs lang={lang} items={breadcrumbs} />

        <div className="text-center max-w-2xl mx-auto space-y-2.5">
          <h1 className="text-3xl sm:text-4xl font-semibold text-[#f7f8f8] tracking-tight">
            {toolData.heading}
          </h1>
          <p className="text-sm sm:text-base text-[#8a8f98] leading-relaxed">
            {toolData.subheading}
          </p>
        </div>

        {tool === 'days-between-dates' && <DaysBetweenCalculator lang={lang} />}
        {tool === 'add-subtract-days' && <AddSubtractCalculator lang={lang} />}
        {tool === 'birthday-countdown' && <BirthdayCountdownCalculator lang={lang} />}
        {tool === 'half-birthday' && <HalfBirthdayCalculator lang={lang} />}
        {tool === 'pet-age' && <PetAgeCalculator lang={lang} />}

        <article className="bg-[#0f1011] border border-[#23252a] rounded-[12px] p-6 sm:p-10 space-y-8 text-sm text-[#d0d6e0] leading-relaxed shadow-sm mt-10 sm:mt-14">
          {toolData.sections.map((section, idx) => (
            <div key={idx} className={`space-y-3 ${idx > 0 ? 'pt-6 border-t border-[#18191a]' : ''}`}>
              <h2 className="text-xl font-semibold text-[#f7f8f8] tracking-tight">
                {section.title}
              </h2>
              {section.paragraphs.map((p, pIdx) => (
                <p key={pIdx} className="text-[#8a8f98]">
                  {p}
                </p>
              ))}
              {section.cards && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                  {section.cards.map((card, cIdx) => (
                    <div
                      key={cIdx}
                      className="p-4 bg-[#141516] border border-[#23252a] rounded-[8px] space-y-1.5"
                    >
                      <h3 className="font-medium text-[#f7f8f8] text-xs">{card.title}</h3>
                      <p className="text-xs text-[#8a8f98]">{card.desc}</p>
                    </div>
                  ))}
                </div>
              )}
              {section.bulletPoints && (
                <ul className="list-disc pl-5 space-y-1.5 text-xs text-[#8a8f98]">
                  {section.bulletPoints.map((bp, bIdx) => (
                    <li key={bIdx}>{bp}</li>
                  ))}
                </ul>
              )}
            </div>
          ))}

          {toolData.faqs.length > 0 && (
            <div className="space-y-3 pt-6 border-t border-[#18191a]">
              <h2 className="text-xl font-semibold text-[#f7f8f8] tracking-tight">
                {lang === 'es' ? 'Preguntas Frecuentes' : 'Perguntas Frequentes'}
              </h2>
              <div className="space-y-3 pt-2">
                {toolData.faqs.map((item, fIdx) => (
                  <div
                    key={fIdx}
                    className="p-5 bg-[#141516] border border-[#23252a] rounded-[8px] space-y-2"
                  >
                    <h3 className="font-medium text-[#f7f8f8] text-sm">{item.q}</h3>
                    <p className="text-xs sm:text-sm text-[#8a8f98] leading-relaxed">{item.a}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </article>

        <ToolsHub lang={lang} />
      </div>
    </PageShell>
  );
}
