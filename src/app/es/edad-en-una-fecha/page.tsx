import type { Metadata } from 'next';
import Link from 'next/link';
import PageShell from '@/components/PageShell';
import Breadcrumbs from '@/components/Breadcrumbs';
import Calculator from '@/components/Calculator';
import ToolsHub from '@/components/ToolsHub';
import { buildJsonLd, buildPageMetadata } from '@/lib/seo';

const alternateUrls = {
  en: '/age-on-a-date/',
  es: '/es/edad-en-una-fecha/',
  pt: '/pt/idade-em-uma-data/',
};

const title = 'Calcular Edad en una Fecha: Fechas Límite y Trámites';
const description =
  'Calcula tu edad exacta en cualquier fecha pasada o futura. Verifica requisitos para convocatorias públicas, jubilación, trámites de cédula y matrículas.';

const faqItems = [
  {
    q: '¿Cómo calcula la herramienta la edad en una fecha futura o pasada?',
    a: 'Aplica el algoritmo de arrastre cronológico entre la fecha de nacimiento y la fecha de referencia elegida, devolviendo los años, meses y días cumplidos sin redondeos inexactos.',
  },
  {
    q: '¿Por qué es decisivo el cálculo de edad a una fecha de corte en trámites oficiales?',
    a: 'En convocatorias de empleo público y oposiciones en el ámbito hispanohablante, las bases exigen tener una edad mínima o no superar una edad máxima en la fecha exacta de cierre de postulaciones.',
  },
  {
    q: '¿Puedo calcular qué edad tenía en un momento histórico del pasado?',
    a: 'Sí. Puedes seleccionar cualquier fecha posterior a tu nacimiento para conocer con precisión matemática cuántos años, meses y días tenías en ese día.',
  },
  {
    q: '¿Cómo se manejan los años bisiestos en proyecciones futuras?',
    a: 'El motor computa de forma continua todos los días 29 de febrero entre ambas fechas. Para nacidos en 29 de febrero, se aplica la convención civil del 28 de febrero en años comunes.',
  },
  {
    q: '¿Los datos introducidos quedan guardados en algún servidor?',
    a: 'No. Toda la computación se procesa de forma 100% local en tu navegador con JavaScript. Ninguna fecha sale de tu dispositivo.',
  },
  {
    q: '¿Qué ocurre si la fecha límite elegida es anterior a mi nacimiento?',
    a: 'El sistema indicará que la fecha objetivo debe ser posterior a la fecha de nacimiento para poder realizar el cómputo cronológico.',
  },
];

export const metadata: Metadata = buildPageMetadata({
  title,
  description,
  lang: 'es',
  currentPath: '/es/edad-en-una-fecha/',
  alternateUrls,
  keywords: ['calcular edad en una fecha', 'edad a fecha de corte', 'calculadora de edad oposiciones'],
});

export default function EsEdadEnUnaFechaPage() {
  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqItems.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    })),
  };

  const breadcrumbs = [{ label: 'Herramientas', href: '/es/tools/' }, { label: 'Edad en una Fecha' }];
  const schemas = buildJsonLd({
    title,
    description,
    lang: 'es',
    currentPath: '/es/edad-en-una-fecha/',
    alternateUrls,
    pageType: 'calculator',
    breadcrumbs,
    extraSchemas: [faqJsonLd],
  });

  return (
    <PageShell lang="es" currentPath="/es/edad-en-una-fecha/" schemas={schemas}>
      <div className="space-y-10">
        <Breadcrumbs lang="es" items={breadcrumbs} />

        <div className="text-center max-w-2xl mx-auto space-y-2.5">
          <h1 className="text-3xl sm:text-4xl font-semibold text-[#f7f8f8] tracking-tight">
            Calcular Edad en una Fecha Específica
          </h1>
          <p className="text-sm sm:text-base text-[#8a8f98] leading-relaxed">
            Determina tu edad cronológica exacta en cualquier fecha pasada o futura del calendario. 100% privado.
          </p>
        </div>

        <div className="bg-[#0f1011] border border-[#23252a] rounded-[12px] p-5 sm:p-6 text-xs sm:text-sm text-[#d0d6e0] leading-relaxed shadow-sm">
          <p>
            Nuestra herramienta de <strong className="text-[#f7f8f8]">edad en una fecha específica</strong> calcula el tiempo exacto transcurrido entre tu fecha de nacimiento y cualquier fecha de corte en años, meses y días cumplidos para convocatorias, oposiciones y trámites legales.
          </p>
        </div>

        <Calculator lang="es" initialMode="on-date" />

        <article className="bg-[#0f1011] border border-[#23252a] rounded-[12px] p-6 sm:p-10 space-y-8 text-sm text-[#d0d6e0] leading-relaxed shadow-sm mt-10 sm:mt-14">
          <div className="space-y-3">
            <h2 className="text-xl font-semibold text-[#f7f8f8] tracking-tight">
              Cómo Calcular la Edad en una Fecha Límite
            </h2>
            <p className="text-[#8a8f98]">
              El motor utiliza aritmética de préstamo discreto del calendario gregoriano (días exactos de cada mes y años bisiestos) sin aproximaciones de 30 días. Explora también la{' '}
              <Link href="/es/" className="text-[#5e6ad2] hover:underline">
                Calculadora de Edad
              </Link>{' '}
              o los{' '}
              <Link href="/es/dias-de-vida/" className="text-[#5e6ad2] hover:underline">
                Días de Vida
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
