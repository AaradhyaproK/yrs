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

const title = 'Calculadora de Dias de Vida: Quantos Dias Já Viveu?';
const description =
  'Descubra quantos dias, horas e minutos você já viveu na Terra. Calcule seu próximo marco de 10.000 dias com esta ferramenta rápida e 100% privada.';

const faqItems = [
  {
    q: 'Como a calculadora determina quantos dias de vida eu tenho?',
    a: 'O sistema converte a data de nascimento e o momento presente para UTC à meia-noite e divide a diferença em milissegundos por 86.400.000 ms, assegurando precisão total sem variações de horário de verão.',
  },
  {
    q: 'Com quantos anos uma pessoa completa 10.000 dias de vida?',
    a: 'O marco de 10.000 dias de vida ocorre aproximadamente aos 27 anos, 4 meses e 15 dias de idade (computando os anos bissextos). Trata-se de uma data muito comemorada entre adultos jovens.',
  },
  {
    q: 'Os anos bissextos são computados no total de dias vividos?',
    a: 'Sim. Todo dia 29 de fevereiro vivenciado ao longo de sua trajetória é somado automaticamente na contagem total de dias corridos.',
  },
  {
    q: 'É possível saber quantas horas e minutos eu já vivi?',
    a: 'Sim. A ferramenta multiplica a quantidade de dias solares por 24 horas e os minutos multiplicando as horas por 60 para apresentar os totais acumulados.',
  },
  {
    q: 'A minha data de nascimento fica gravada em algum banco de dados?',
    a: 'Não. Todas as rotinas operam 100% no navegador do seu celular ou computador em JavaScript. Nenhuma informação pessoal é enviada para servidores.',
  },
  {
    q: 'Qual o significado do marco de 20.000 dias de vida?',
    a: 'Alcançar 20.000 dias de vida acontece por volta dos 54 anos e 9 meses, simbolizando mais de meio século de vivências acumuladas.',
  },
];

export const metadata: Metadata = buildPageMetadata({
  title,
  description,
  lang: 'pt',
  currentPath: '/pt/dias-de-vida/',
  alternateUrls,
  keywords: ['dias de vida', 'quantos dias eu ja vivi', 'calculadora 10000 dias de vida'],
});

export default function PtDiasDeVidaPage() {
  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqItems.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    })),
  };

  const breadcrumbs = [{ label: 'Ferramentas', href: '/pt/tools/' }, { label: 'Dias de Vida' }];
  const schemas = buildJsonLd({
    title,
    description,
    lang: 'pt',
    currentPath: '/pt/dias-de-vida/',
    alternateUrls,
    pageType: 'calculator',
    breadcrumbs,
    extraSchemas: [faqJsonLd],
  });

  return (
    <PageShell lang="pt" currentPath="/pt/dias-de-vida/" schemas={schemas}>
      <div className="space-y-10">
        <Breadcrumbs lang="pt" items={breadcrumbs} />

        <div className="text-center max-w-2xl mx-auto space-y-2.5">
          <h1 className="text-3xl sm:text-4xl font-semibold text-[#f7f8f8] tracking-tight">
            Calculadora de Dias de Vida: Quantos Dias Você Já Viveu?
          </h1>
          <p className="text-sm sm:text-base text-[#8a8f98] leading-relaxed">
            Calcule o total de dias na Terra, a contagem para seus 10.000 dias e estatísticas vitais.
          </p>
        </div>

        <div className="bg-[#0f1011] border border-[#23252a] rounded-[12px] p-5 sm:p-6 text-xs sm:text-sm text-[#d0d6e0] leading-relaxed shadow-sm">
          <p>
            A <strong className="text-[#f7f8f8]">calculadora de dias de vida</strong> calcula o total acumulado de dias corridos desde o seu nascimento, revelando marcos como 10.000 ou 20.000 dias na Terra.
          </p>
        </div>

        <DaysAliveCalculator lang="pt" />

        <article className="bg-[#0f1011] border border-[#23252a] rounded-[12px] p-6 sm:p-10 space-y-8 text-sm text-[#d0d6e0] leading-relaxed shadow-sm mt-10 sm:mt-14">
          <div className="space-y-3">
            <h2 className="text-xl font-semibold text-[#f7f8f8] tracking-tight">
              Como São Calculados os Dias Vividos
            </h2>
            <p className="text-[#8a8f98]">
              Utilizamos marcas UTC à meia-noite para eliminar erros de horário de verão. Veja também a{' '}
              <Link href="/pt/" className="text-[#5e6ad2] hover:underline">
                Calculadora de Idade
              </Link>{' '}
              ou{' '}
              <Link href="/pt/idade-em-uma-data/" className="text-[#5e6ad2] hover:underline">
                Idade em uma Data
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
