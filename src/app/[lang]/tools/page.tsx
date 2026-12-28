import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import PageShell from '@/components/PageShell';
import Breadcrumbs from '@/components/Breadcrumbs';
import ToolsHub from '@/components/ToolsHub';
import { buildJsonLd, buildPageMetadata, LAUNCH_LANGS } from '@/lib/seo';
import { getTranslations, type SupportedLocale } from '@/i18n/utils';

const titles: Record<string, string> = {
  es: 'Calculadoras de Fechas y Cronología',
  pt: 'Calculadoras de Datas e Cronometria',
};

const descriptions: Record<string, string> = {
  es: 'Explora nuestra suite de calculadoras de fechas: días entre dos fechas, días vividos, sumar o restar días, cuenta atrás y edad de mascotas.',
  pt: 'Explore nossa coleção de calculadoras de datas: dias entre duas datas, dias vividos, somar ou subtrair dias, contagem regressiva e idade pet.',
};

export function generateStaticParams() {
  return LAUNCH_LANGS.filter((l) => l !== 'en').map((lang) => ({ lang }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang: rawLang } = await params;
  if (!LAUNCH_LANGS.includes(rawLang as SupportedLocale) || rawLang === 'en') return {};
  const lang = rawLang as SupportedLocale;
  const t = getTranslations(lang);
  const title = titles[lang] || `${t.nav.tools} - YearsDays`;
  const description = descriptions[lang] || descriptions.es;

  return buildPageMetadata({
    title,
    description,
    lang,
    currentPath: `/${lang}/tools/`,
  });
}

export default async function LocalizedToolsIndexPage({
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
  const title = titles[lang] || `${t.nav.tools} - YearsDays`;
  const description = descriptions[lang] || descriptions.es;

  const breadcrumbs = [{ label: t.nav.tools }];
  const schemas = buildJsonLd({
    title,
    description,
    lang,
    currentPath: `/${lang}/tools/`,
    pageType: 'webpage',
    breadcrumbs,
  });

  return (
    <PageShell lang={lang} currentPath={`/${lang}/tools/`} schemas={schemas}>
      <div className="space-y-10">
        <Breadcrumbs lang={lang} items={breadcrumbs} />

        <div className="text-center max-w-2xl mx-auto space-y-2.5">
          <h1 className="text-3xl sm:text-4xl font-semibold text-[#f7f8f8] tracking-tight">
            {title}
          </h1>
          <p className="text-sm sm:text-base text-[#8a8f98] leading-relaxed">{description}</p>
        </div>

        <div className="space-y-4">
          <ToolsHub lang={lang} hideHeader={true} />
        </div>

        <article className="bg-[#0f1011] border border-[#23252a] rounded-[12px] p-6 sm:p-10 space-y-6 text-sm text-[#d0d6e0] leading-relaxed shadow-sm mt-10 sm:mt-14">
          <h2 className="text-xl font-semibold text-[#f7f8f8] tracking-tight">
            {lang === 'es'
              ? 'Cálculo Cronológico de Alta Precisión'
              : 'Cálculo Cronológico de Alta Precisão'}
          </h2>
          <p className="text-[#8a8f98]">
            {lang === 'es'
              ? 'Cada herramienta de nuestra suite está diseñada con aritmética de calendario UTC pura para eliminar errores por cambios de hora (horario de verano/invierno), desajustes en meses de longitud irregular y años bisiestos.'
              : 'Todas as calculadoras da nossa plataforma operam com aritmética de calendário UTC pura para evitar desvios de horário de verão, variações de meses e ajustes de anos bissextos.'}
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <div className="p-4 bg-[#141516] border border-[#23252a] rounded-[8px] space-y-1.5">
              <h3 className="font-medium text-sm text-[#f7f8f8]">
                {lang === 'es' ? '100% Privado en tu Navegador' : '100% Privado no seu Navegador'}
              </h3>
              <p className="text-xs text-[#8a8f98]">
                {lang === 'es'
                  ? 'Tus fechas y datos personales nunca se envían por internet ni se guardan en cookies o servidores.'
                  : 'Suas datas e dados pessoais nunca são enviados pela rede nem salvos em cookies ou servidores.'}
              </p>
            </div>
            <div className="p-4 bg-[#141516] border border-[#23252a] rounded-[8px] space-y-1.5">
              <h3 className="font-medium text-sm text-[#f7f8f8]">
                {lang === 'es' ? 'Precisión Gregoriana y Bisiestos' : 'Precisão Gregoriana e Bissextos'}
              </h3>
              <p className="text-xs text-[#8a8f98]">
                {lang === 'es'
                  ? 'Soporte completo para años bisiestos seculares, nacidos el 29 de febrero y ajuste de fin de mes.'
                  : 'Suporte integral para anos bissextos seculares, nascidos em 29 de fevereiro e limites de fim de mês.'}
              </p>
            </div>
          </div>
        </article>
      </div>
    </PageShell>
  );
}
