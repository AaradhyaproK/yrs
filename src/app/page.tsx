import type { Metadata } from 'next';
import PageShell from '@/components/PageShell';
import Calculator from '@/components/Calculator';
import ToolsHub from '@/components/ToolsHub';
import { getEditorialEntry } from '@/lib/editorial';
import { buildJsonLd, buildPageMetadata } from '@/lib/seo';

const entry = getEditorialEntry('en');
const title = entry?.title || 'Age Calculator: Exact Age in Years, Months and Days';
const description =
  entry?.description ||
  'Calculate your exact age in years, months, days, hours and minutes. Private age calculator with leap year handling and no stored birthdate data.';

export const metadata: Metadata = buildPageMetadata({
  title,
  description,
  lang: 'en',
  currentPath: '/',
  keywords: [
    'age calculator',
    'how old am i today',
    'exact age calculator',
    'chronological age calculator',
    'age in years months days',
    'birthday calculator',
  ],
});

export default function HomePage() {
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
    lang: 'en',
    currentPath: '/',
    pageType: 'home',
    extraSchemas: [faqJsonLd],
  });

  return (
    <PageShell lang="en" currentPath="/" schemas={schemas}>
      <div className="space-y-10">
        <div className="text-center max-w-2xl mx-auto space-y-2.5">
          <h1 className="text-3xl sm:text-4xl font-semibold text-[#f7f8f8] tracking-tight">
            Age Calculator: How Old Am I Today?
          </h1>
          <p className="text-sm sm:text-base text-[#8a8f98] leading-relaxed">
            Calculate your precise chronological age in years, months, days, hours, and minutes. 100% private and client-side.
          </p>
        </div>

        <div className="bg-[#0f1011] border border-[#23252a] rounded-[12px] p-5 sm:p-6 text-xs sm:text-sm text-[#d0d6e0] leading-relaxed shadow-sm">
          <p>
            An <strong className="text-[#f7f8f8]">age calculator</strong> answers the question{' '}
            <em>&ldquo;How old am I today?&rdquo;</em> by determining the exact elapsed chronological time between your date of birth and the current date (or a chosen target date). It breaks down your lifespan into discrete calendar years, complete calendar months, and remaining days, while accounting for leap years, variable month lengths, and daylight saving time adjustments.
          </p>
        </div>

        <Calculator lang="en" />

        {entry && (
          <article className="bg-[#0f1011] border border-[#23252a] rounded-[12px] p-6 sm:p-10 space-y-6 text-sm text-[#d0d6e0] leading-relaxed shadow-sm mt-10 sm:mt-14">
            <div
              className="prose prose-invert max-w-none space-y-4 [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:text-[#f7f8f8] [&_h2]:tracking-tight [&_h2]:pt-4 [&_h3]:text-base [&_h3]:font-semibold [&_h3]:text-[#f7f8f8] [&_p]:text-[#8a8f98] [&_li]:text-[#8a8f98] [&_strong]:text-[#f7f8f8] [&_a]:text-[#5e6ad2] [&_a:hover]:underline [&_ul]:list-disc [&_ul]:pl-5 [&_ol]:list-decimal [&_ol]:pl-5 [&_table]:w-full [&_table]:text-xs [&_table]:border [&_table]:border-[#23252a] [&_th]:p-3 [&_th]:text-left [&_th]:bg-[#141516] [&_th]:text-[#8a8f98] [&_td]:p-3 [&_td]:border-t [&_td]:border-[#18191a]"
              dangerouslySetInnerHTML={{ __html: entry.html }}
            />

            {faqItems.length > 0 && (
              <div className="pt-6 border-t border-[#18191a]">
                <h2 className="text-xl font-semibold text-[#f7f8f8] mb-4 tracking-tight">
                  Frequently Asked Questions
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

        <ToolsHub lang="en" />
      </div>
    </PageShell>
  );
}
