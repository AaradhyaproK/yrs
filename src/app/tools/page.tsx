import type { Metadata } from 'next';
import PageShell from '@/components/PageShell';
import Breadcrumbs from '@/components/Breadcrumbs';
import ToolsHub from '@/components/ToolsHub';
import { buildJsonLd, buildPageMetadata } from '@/lib/seo';

const title = 'Date and Age Calculators';
const description =
  'Free date and age tools for exact age, days alive, days between dates, birthday countdowns, half birthdays and date calculations.';

export const metadata: Metadata = buildPageMetadata({
  title,
  description,
  lang: 'en',
  currentPath: '/tools/',
  keywords: [
    'date calculators',
    'age calculators',
    'days between dates',
    'birthday countdown',
    'half birthday calculator',
    'pet age calculator',
  ],
});

export default function ToolsIndexPage() {
  const breadcrumbs = [{ label: 'All Tools' }];
  const schemas = buildJsonLd({
    title,
    description,
    lang: 'en',
    currentPath: '/tools/',
    pageType: 'webpage',
    breadcrumbs,
  });

  return (
    <PageShell lang="en" currentPath="/tools/" schemas={schemas}>
      <div className="space-y-10">
        <Breadcrumbs lang="en" items={breadcrumbs} />

        <div className="text-center max-w-2xl mx-auto space-y-2.5">
          <h1 className="text-3xl sm:text-4xl font-semibold text-[#f7f8f8] tracking-tight">
            Chronological Date &amp; Age Calculators
          </h1>
          <p className="text-sm sm:text-base text-[#8a8f98] leading-relaxed">
            Specialized date math and chronological calculation engines engineered with mathematical precision and client-side privacy.
          </p>
        </div>

        <div className="space-y-4">
          <ToolsHub lang="en" hideHeader={true} />
        </div>

        <article className="bg-[#0f1011] border border-[#23252a] rounded-[12px] p-6 sm:p-10 space-y-6 text-sm text-[#d0d6e0] leading-relaxed shadow-sm mt-10 sm:mt-14">
          <h2 className="text-xl font-semibold text-[#f7f8f8] tracking-tight">
            High-Precision Chronological Computing
          </h2>
          <p className="text-[#8a8f98]">
            Every tool in our suite is built upon pure UTC calendar arithmetic to eliminate daylight saving time errors, irregular month rollover glitches, and leap year inaccuracies. Whether calculating statutory legal deadlines, tracking biological milestones, or computing interval durations, our algorithms guarantee mathematically verifiable results.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <div className="p-4 bg-[#141516] border border-[#23252a] rounded-[8px] space-y-1.5">
              <h3 className="font-medium text-sm text-[#f7f8f8]">100% Client-Side Privacy</h3>
              <p className="text-xs text-[#8a8f98]">
                Your dates, ages, and personal timelines never leave your device. No cloud analytics, no server cookies, and no tracking.
              </p>
            </div>
            <div className="p-4 bg-[#141516] border border-[#23252a] rounded-[8px] space-y-1.5">
              <h3 className="font-medium text-sm text-[#f7f8f8]">Gregorian Leap Year Precision</h3>
              <p className="text-xs text-[#8a8f98]">
                Full historical and forward support for leap centuries, February 29 birthdays, and month-end clamping rules.
              </p>
            </div>
          </div>
        </article>
      </div>
    </PageShell>
  );
}
