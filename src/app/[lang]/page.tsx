import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import PageShell from '@/components/PageShell';
import Calculator from '@/components/Calculator';
import ToolsHub from '@/components/ToolsHub';
import { getEditorialEntry } from '@/lib/editorial';
import { buildJsonLd, buildPageMetadata, LAUNCH_LANGS } from '@/lib/seo';
import { getTranslations, type SupportedLocale } from '@/i18n/utils';

export function generateStaticParams() {
  return LAUNCH_LANGS.filter((l) => l !== 'en').map((lang) => ({ lang }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang: rawLang } = await params;
  if (!LAUNCH_LANGS.includes(rawLang as SupportedLocale) || rawLang === 'en') {
    return {};
  }
  const lang = rawLang as SupportedLocale;
  const entry = getEditorialEntry(lang);
  const t = getTranslations(lang);
  const title = entry?.title || t.nav.calculator;
  const description = entry?.description || t.results.ageTitle;

  return buildPageMetadata({
    title,
    description,
    lang,
    currentPath: `/${lang}/`,
  });
}

export default async function LocalizedHomePage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang: rawLang } = await params;
  if (!LAUNCH_LANGS.includes(rawLang as SupportedLocale) || rawLang === 'en') {
    notFound();
  }
  const lang = rawLang as SupportedLocale;
  const t = getTranslations(lang);
  const entry = getEditorialEntry(lang);

  const title = entry?.title || t.nav.calculator;
  const description = entry?.description || t.results.ageTitle;
  const faqItems = entry?.faq || [];

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqItems.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.a,
      },
    })),
  };

  const schemas = buildJsonLd({
    title,
    description,
    lang,
    currentPath: `/${lang}/`,
    pageType: 'home',
    extraSchemas: [faqJsonLd],
  });

  const heading =
    lang === 'es'
      ? 'Calculadora de Edad: ¿Cuántos Años Tengo Hoy?'
      : lang === 'pt'
      ? 'Calculadora de Idade: Quantos Anos Eu Tenho Hoje?'
      : title;

  return (
    <PageShell lang={lang} currentPath={`/${lang}/`} schemas={schemas}>
      <div className="space-y-10">
        <div className="text-center max-w-2xl mx-auto space-y-2.5">
          <h1 className="text-3xl sm:text-4xl font-semibold text-[#f7f8f8] tracking-tight">
            {heading}
          </h1>
          <p className="text-sm sm:text-base text-[#8a8f98] leading-relaxed">{description}</p>
        </div>

        <div className="bg-[#0f1011] border border-[#23252a] rounded-[12px] p-5 sm:p-6 text-xs sm:text-sm text-[#d0d6e0] leading-relaxed shadow-sm">
          <p>
            {lang === 'es' && (
              <>
                Una <strong className="text-[#f7f8f8]">calculadora de edad</strong> responde con exactitud a la pregunta{' '}
                <em>&ldquo;¿cuántos años tengo hoy?&rdquo;</em> determinando el tiempo cronológico transcurrido entre tu fecha de nacimiento y la fecha actual o una fecha límite específica. Expresa la duración en años cumplidos, meses y días exactos, considerando las irregularidades del calendario gregoriano como años bisiestos y meses de diferente duración.
              </>
            )}
            {lang === 'pt' && (
              <>
                Uma <strong className="text-[#f7f8f8]">calculadora de idade</strong> responde com precisão à pergunta{' '}
                <em>&ldquo;quantos anos eu tenho hoje?&rdquo;</em> computando o intervalo cronológico exato entre a data de nascimento e a data atual ou uma data de referência. O resultado é decomposto em anos completos, meses e dias restantes, compensando automaticamente anos bissextos e durações variáveis dos meses no calendário gregoriano.
              </>
            )}
          </p>
        </div>

        <Calculator lang={lang} />

        {entry && (
          <article className="bg-[#0f1011] border border-[#23252a] rounded-[12px] p-6 sm:p-10 space-y-6 text-sm text-[#d0d6e0] leading-relaxed shadow-sm mt-10 sm:mt-14">
            <div
              className="prose prose-invert max-w-none space-y-4 [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:text-[#f7f8f8] [&_h2]:tracking-tight [&_h2]:pt-4 [&_h3]:text-base [&_h3]:font-semibold [&_h3]:text-[#f7f8f8] [&_p]:text-[#8a8f98] [&_li]:text-[#8a8f98] [&_strong]:text-[#f7f8f8] [&_a]:text-[#5e6ad2] [&_a:hover]:underline [&_ul]:list-disc [&_ul]:pl-5 [&_ol]:list-decimal [&_ol]:pl-5 [&_table]:w-full [&_table]:text-xs [&_table]:border [&_table]:border-[#23252a] [&_th]:p-3 [&_th]:text-left [&_th]:bg-[#141516] [&_th]:text-[#8a8f98] [&_td]:p-3 [&_td]:border-t [&_td]:border-[#18191a]"
              dangerouslySetInnerHTML={{ __html: entry.html }}
            />

            {faqItems.length > 0 && (
              <div className="pt-6 border-t border-[#18191a]">
                <h2 className="text-xl font-semibold text-[#f7f8f8] mb-4 tracking-tight">
                  {lang === 'es' ? 'Preguntas Frecuentes' : lang === 'pt' ? 'Perguntas Frequentes' : 'FAQ'}
                </h2>
                <div className="space-y-3">
                  {faqItems.map((item, idx) => (
                    <div
                      key={idx}
                      className="p-5 bg-[#141516] border border-[#23252a] rounded-[8px] space-y-2"
                    >
                      <h3 className="font-medium text-[#f7f8f8] text-sm">{item.q}</h3>
                      <p className="text-xs sm:text-sm text-[#8a8f98] leading-relaxed">
                        {item.a}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="pt-4 border-t border-[#18191a] flex flex-wrap items-center justify-between text-xs text-[#62666d] font-mono">
              <span>
                Reviewed by: <strong className="text-[#8a8f98]">{entry.author}</strong>
              </span>
              <span>
                Last verified:{' '}
                <time dateTime={entry.lastUpdated} className="text-[#8a8f98]">
                  {entry.lastUpdated}
                </time>
              </span>
            </div>
          </article>
        )}

        <ToolsHub lang={lang} />
      </div>
    </PageShell>
  );
}
