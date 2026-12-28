import type { Metadata } from 'next';
import Link from 'next/link';
import PageShell from '@/components/PageShell';
import Breadcrumbs from '@/components/Breadcrumbs';
import DaysAliveCalculator from '@/components/tools/DaysAliveCalculator';
import ToolsHub from '@/components/ToolsHub';
import { buildJsonLd, buildPageMetadata } from '@/lib/seo';

const alternateUrls = {
  en: '/days-alive/',
  es: '/es/dias-de-vida/',
  pt: '/pt/dias-de-vida/',
};

const title = 'Calculadora de Días de Vida: ¿Cuántos Días Has Vivido?';
const description =
  'Calcula cuántos días, horas y minutos has vivido en la Tierra. Descubre cuándo cumplirás 10.000 días de vida y consulta datos vitales y astronómicos.';

const faqItems = [
  {
    q: '¿Cómo calcula la herramienta los días totales que he vivido?',
    a: 'Convierte la fecha de nacimiento y la fecha actual a marcas de tiempo UTC a medianoche y divide la diferencia en milisegundos entre 86.400.000 ms, eliminando posibles desfases horarios o de cambio de hora.',
  },
  {
    q: '¿A qué edad se cumplen 10.000 días de vida?',
    a: 'El hito de los 10.000 días de vida se alcanza aproximadamente a los 27 años, 4 meses y 15 días (incluyendo los días bisiestos correspondientes). Es un gran motivo de celebración personal.',
  },
  {
    q: '¿Se contabilizan los días bisiestos en el total de días vividos?',
    a: 'Sí. Cada día 29 de febrero transcurrido a lo largo de tu vida se añade automáticamente a la suma total de días solares vividos.',
  },
  {
    q: '¿Puedo conocer cuántas horas y minutos he vivido?',
    a: 'Sí. La herramienta multiplica los días solares transcurridos por 24 horas y los minutos multiplicando las horas por 60 para ofrecer el desglose completo.',
  },
  {
    q: '¿Los datos de nacimiento se transmiten a la red?',
    a: 'No. El cálculo se efectúa íntegramente en tu navegador web. Ninguna información personal o fecha se almacena ni se comparte con terceros.',
  },
  {
    q: '¿Qué representa el hito de los 20.000 días?',
    a: 'Cumplir 20.000 días de vida ocurre cerca de los 54 años y 9 meses, simbolizando más de cinco décadas completas de trayectoria vital en la Tierra.',
  },
];

export const metadata: Metadata = buildPageMetadata({
  title,
  description,
  lang: 'es',
  currentPath: '/es/dias-de-vida/',
  alternateUrls,
  keywords: ['dias de vida', 'cuantos dias he vivido', 'calculadora 10000 dias de vida'],
});

export default function EsDiasDeVidaPage() {
  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqItems.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    })),
  };

  const breadcrumbs = [{ label: 'Herramientas', href: '/es/tools/' }, { label: 'Días de Vida' }];
  const schemas = buildJsonLd({
    title,
    description,
    lang: 'es',
    currentPath: '/es/dias-de-vida/',
    alternateUrls,
    pageType: 'calculator',
    breadcrumbs,
    extraSchemas: [faqJsonLd],
  });

  return (
    <PageShell lang="es" currentPath="/es/dias-de-vida/" schemas={schemas}>
      <div className="space-y-10">
        <Breadcrumbs lang="es" items={breadcrumbs} />

        <div className="text-center max-w-2xl mx-auto space-y-2.5">
          <h1 className="text-3xl sm:text-4xl font-semibold text-[#f7f8f8] tracking-tight">
            Calculadora de Días de Vida: ¿Cuántos Días Has Vivido?
          </h1>
          <p className="text-sm sm:text-base text-[#8a8f98] leading-relaxed">
            Calcula tu total de días en la Tierra, la cuenta atrás hacia tus 10.000 días y estadísticas vitales.
          </p>
        </div>

        <div className="bg-[#0f1011] border border-[#23252a] rounded-[12px] p-5 sm:p-6 text-xs sm:text-sm text-[#d0d6e0] leading-relaxed shadow-sm">
          <p>
            La <strong className="text-[#f7f8f8]">calculadora de días de vida</strong> computa el total acumulado de días calendario transcurridos desde tu nacimiento, revelando hitos como tus 10.000 o 20.000 días en la Tierra.
          </p>
        </div>

        <DaysAliveCalculator lang="es" />

        <article className="bg-[#0f1011] border border-[#23252a] rounded-[12px] p-6 sm:p-10 space-y-8 text-sm text-[#d0d6e0] leading-relaxed shadow-sm mt-10 sm:mt-14">
          <div className="space-y-3">
            <h2 className="text-xl font-semibold text-[#f7f8f8] tracking-tight">
              Cómo Se Calculan los Días Vividos
            </h2>
            <p className="text-[#8a8f98]">
              Utilizamos marcas de tiempo UTC a medianoche para evitar desfases por cambio de hora. Consulta también la{' '}
              <Link href="/es/" className="text-[#5e6ad2] hover:underline">
                Calculadora de Edad
              </Link>{' '}
              o{' '}
              <Link href="/es/edad-en-una-fecha/" className="text-[#5e6ad2] hover:underline">
                Edad en una Fecha
              </Link>
              .
            </p>
          </div>

          <div className="space-y-3 pt-6 border-t border-[#18191a]">
            <h2 className="text-xl font-semibold text-[#f7f8f8] tracking-tight">
              Preguntas Frecuentes
            </h2>
            <div className="space-y-3 pt-2">
              {faqItems.map((item, idx) => (
                <div
                  key={idx}
                  className="p-5 bg-[#141516] border border-[#23252a] rounded-[8px] space-y-2"
                >
                  <h3 className="font-medium text-[#f7f8f8] text-sm">{item.q}</h3>
                  <p className="text-xs sm:text-sm text-[#8a8f98] leading-relaxed">{item.a}</p>
                </div>
              ))}
            </div>
          </div>
        </article>

        <ToolsHub lang="es" />
      </div>
    </PageShell>
  );
}
