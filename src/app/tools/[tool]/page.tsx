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
import { englishToolsData } from '@/content/englishToolsData';
import { buildJsonLd, buildPageMetadata } from '@/lib/seo';

const TOOLS = [
  'days-between-dates',
  'add-subtract-days',
  'birthday-countdown',
  'half-birthday',
  'pet-age',
] as const;

export function generateStaticParams() {
  return TOOLS.map((tool) => ({ tool }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ tool: string }>;
}): Promise<Metadata> {
  const { tool } = await params;
  const toolData = englishToolsData[tool];
  if (!toolData) return {};

  return buildPageMetadata({
    title: toolData.title,
    description: toolData.description,
    lang: 'en',
    currentPath: `/tools/${tool}/`,
  });
}

export default async function EnglishToolPage({
  params,
}: {
  params: Promise<{ tool: string }>;
}) {
  const { tool } = await params;
  const toolData = englishToolsData[tool];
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

  const breadcrumbs = [{ label: 'Tools', href: '/tools/' }, { label: toolData.breadcrumbLabel }];
  const schemas = buildJsonLd({
    title: toolData.title,
    description: toolData.description,
    lang: 'en',
    currentPath: `/tools/${tool}/`,
    pageType: 'calculator',
    breadcrumbs,
    extraSchemas: faqJsonLd ? [faqJsonLd] : [],
  });

  return (
    <PageShell lang="en" currentPath={`/tools/${tool}/`} schemas={schemas}>
      <div className="space-y-10">
        <Breadcrumbs lang="en" items={breadcrumbs} />

        <div className="text-center max-w-2xl mx-auto space-y-2.5">
          <h1 className="text-3xl sm:text-4xl font-semibold text-[#f7f8f8] tracking-tight">
            {toolData.heading}
          </h1>
          <p className="text-sm sm:text-base text-[#8a8f98] leading-relaxed">
            {toolData.subheading}
          </p>
        </div>

        {tool === 'days-between-dates' && <DaysBetweenCalculator lang="en" />}
        {tool === 'add-subtract-days' && <AddSubtractCalculator lang="en" />}
        {tool === 'birthday-countdown' && <BirthdayCountdownCalculator lang="en" />}
        {tool === 'half-birthday' && <HalfBirthdayCalculator lang="en" />}
        {tool === 'pet-age' && <PetAgeCalculator lang="en" />}

        <article className="bg-[#0f1011] border border-[#23252a] rounded-[12px] p-6 sm:p-10 space-y-8 text-sm text-[#d0d6e0] leading-relaxed shadow-sm mt-10 sm:mt-14">
          {toolData.articleHtml && (
            <div dangerouslySetInnerHTML={{ __html: toolData.articleHtml }} />
          )}

          {toolData.faqs.length > 0 && (
            <div className="space-y-3 pt-6 border-t border-[#18191a]">
              <h2 className="text-xl font-semibold text-[#f7f8f8] tracking-tight">
                Frequently Asked Questions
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

        <ToolsHub lang="en" />
      </div>
    </PageShell>
  );
}
