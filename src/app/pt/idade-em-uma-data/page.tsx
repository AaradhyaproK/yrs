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

const title = 'Calcular Idade em uma Data: Concursos e Documentos';
const description =
  'Descubra sua idade exata em qualquer data passada ou futura. Ideal para verificar requisitos de concursos públicos na data da posse, INSS e matrículas.';

const faqItems = [
  {
    q: 'Como a ferramenta calcula a idade em uma data futura ou passada?',
    a: 'O sistema utiliza o algoritmo de empréstimo do calendário gregoriano entre a sua data de nascimento e a data-alvo selecionada, retornando anos, meses e dias exatos.',
  },
  {
    q: 'Como a idade é comprovada em concursos públicos no Brasil?',
    a: 'De acordo com a Súmula 266 do Superior Tribunal de Justiça (STJ), os requisitos de habilitação legal e idade mínima devem ser comprovados no ato da posse do cargo público, e não no momento da inscrição.',
  },
  {
    q: 'Posso calcular a idade que eu tinha em um evento histórico no passado?',
    a: 'Sim. Você pode escolher qualquer data posterior ao seu nascimento para descobrir com exatidão a idade que você tinha naquele momento.',
  },
  {
    q: 'Como são tratados os anos bissextos em cálculos futuros?',
    a: 'A ferramenta contabiliza todos os dias 29 de fevereiro ocorridos no período. Para quem nasceu em 29 de fevereiro, adota-se a convenção prática do dia 28 de fevereiro em anos comuns.',
  },
  {
    q: 'Os dados informados ficam salvos na internet?',
    a: 'Não. Todas as rotinas de cálculo são executadas 100% no navegador do seu dispositivo em JavaScript. Nenhuma data pessoal é enviada a servidores remotos.',
  },
  {
    q: 'O que acontece se a data de referência for anterior ao nascimento?',
    a: 'O sistema alertará que a data de referência deve ser posterior à data de nascimento para que o cálculo cronológico seja válido.',
  },
];

export const metadata: Metadata = buildPageMetadata({
  title,
  description,
  lang: 'pt',
  currentPath: '/pt/idade-em-uma-data/',
  alternateUrls,
  keywords: ['calcular idade em uma data', 'idade na data da posse', 'calculadora de idade concurso'],
});

export default function PtIdadeEmUmaDataPage() {
  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqItems.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    })),
  };

  const breadcrumbs = [{ label: 'Ferramentas', href: '/pt/tools/' }, { label: 'Idade em uma Data' }];
  const schemas = buildJsonLd({
    title,
    description,
    lang: 'pt',
    currentPath: '/pt/idade-em-uma-data/',
    alternateUrls,
    pageType: 'calculator',
    breadcrumbs,
    extraSchemas: [faqJsonLd],
  });

  return (
    <PageShell lang="pt" currentPath="/pt/idade-em-uma-data/" schemas={schemas}>
      <div className="space-y-10">
        <Breadcrumbs lang="pt" items={breadcrumbs} />

        <div className="text-center max-w-2xl mx-auto space-y-2.5">
          <h1 className="text-3xl sm:text-4xl font-semibold text-[#f7f8f8] tracking-tight">
            Calcular Idade em uma Data Específica
          </h1>
          <p className="text-sm sm:text-base text-[#8a8f98] leading-relaxed">
            Descubra sua idade cronológica exata em qualquer data passada ou futura do calendário. 100% privado.
          </p>
        </div>

        <div className="bg-[#0f1011] border border-[#23252a] rounded-[12px] p-5 sm:p-6 text-xs sm:text-sm text-[#d0d6e0] leading-relaxed shadow-sm">
          <p>
            Nossa calculadora de <strong className="text-[#f7f8f8]">idade em uma data específica</strong> apura sua idade exata em anos, meses e dias completos em qualquer data-alvo para concursos públicos, aposentadoria do INSS e matrículas escolares.
          </p>
        </div>

        <Calculator lang="pt" initialMode="on-date" />

        <article className="bg-[#0f1011] border border-[#23252a] rounded-[12px] p-6 sm:p-10 space-y-8 text-sm text-[#d0d6e0] leading-relaxed shadow-sm mt-10 sm:mt-14">
          <div className="space-y-3">
            <h2 className="text-xl font-semibold text-[#f7f8f8] tracking-tight">
              Como Calcular a Idade em uma Data de Corte
            </h2>
            <p className="text-[#8a8f98]">
              O cálculo utiliza a aritmética discreta do calendário gregoriano (duração real dos meses e anos bissextos). Confira também a{' '}
              <Link href="/pt/" className="text-[#5e6ad2] hover:underline">
                Calculadora de Idade
              </Link>{' '}
              ou os{' '}
              <Link href="/pt/dias-de-vida/" className="text-[#5e6ad2] hover:underline">
                Dias de Vida
              </Link>
              .
            </p>
          </div>

          <div className="space-y-3 pt-6 border-t border-[#18191a]">
            <h2 className="text-xl font-semibold text-[#f7f8f8] tracking-tight">
              Perguntas Frequentes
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

        <ToolsHub lang="pt" />
      </div>
    </PageShell>
  );
}
