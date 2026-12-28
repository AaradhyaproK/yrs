import type { Metadata } from 'next';
import Link from 'next/link';
import PageShell from '@/components/PageShell';
import Breadcrumbs from '@/components/Breadcrumbs';
import { buildJsonLd, buildPageMetadata } from '@/lib/seo';

const title = 'Age & Date Calculation Guides | YearsDays';
const description =
  'Step-by-step guides on chronological age math, 10,000-day milestones, exam age cutoff formulas, Excel age formulas, and leap year birthday rules.';

const posts = [
  {
    href: '/blog/10000-days-old-milestone/',
    title: 'When Will I Be 10,000 Days Old? (Exact Age & Formula)',
    desc: 'Learn the exact age when you reach 10,000 days alive, how leap years shift the date, and how to find your 10,000th day.',
    tag: 'Milestones',
  },
  {
    href: '/blog/how-to-calculate-age-for-exam-cutoff/',
    title: 'How to Calculate Age on a Cutoff Date for Exams & Forms',
    desc: 'Verify minimum and maximum age eligibility for UPSC, SSC, civil service exams, and school admissions using exact calendar borrowing.',
    tag: 'Cutoffs & Forms',
  },
  {
    href: '/blog/how-to-calculate-age-in-excel/',
    title: 'How to Calculate Exact Age in Years, Months & Days in Excel',
    desc: 'Copy-paste DATEDIF and YEARFRAC formulas for Excel and Google Sheets, plus common leap year pitfalls to avoid.',
    tag: 'Formulas',
  },
  {
    href: '/blog/leap-year-birthday-february-29-rules/',
    title: 'Born on February 29? Legal & Calendar Rules for Leap Day Birthdays',
    desc: 'Understand when leaplings legally turn 18 or 21 in non-leap years across US, UK, and international jurisdictions.',
    tag: 'Calendar Math',
  },
];

export const metadata: Metadata = buildPageMetadata({
  title,
  description,
  lang: 'en',
  currentPath: '/blog/',
  enOnly: true,
});

export default function BlogIndexPage() {
  const breadcrumbs = [{ label: 'Guides' }];
  const schemas = buildJsonLd({
    title,
    description,
    lang: 'en',
    currentPath: '/blog/',
    pageType: 'webpage',
    breadcrumbs,
  });

  return (
    <PageShell lang="en" currentPath="/blog/" schemas={schemas}>
      <div className="space-y-8">
        <Breadcrumbs lang="en" items={breadcrumbs} />

        <div className="text-center max-w-2xl mx-auto space-y-2.5">
          <h1 className="text-3xl sm:text-4xl font-semibold text-[#f7f8f8] tracking-tight">
            Chronological Age &amp; Date Guides
          </h1>
          <p className="text-sm sm:text-base text-[#8a8f98] leading-relaxed">
            Practical tutorials on exact age formulas, milestone math, cutoff verification, and calendar rules.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {posts.map((post) => (
            <Link
              key={post.href}
              href={post.href}
              className="p-6 rounded-[12px] border border-[#23252a] bg-[#0f1011] hover:bg-[#141516] hover:border-[#34343a] transition-all space-y-2.5 block"
            >
              <span className="inline-block text-[11px] font-mono uppercase tracking-wider text-[#5e6ad2]">
                {post.tag}
              </span>
              <h2 className="text-lg font-semibold text-[#f7f8f8]">{post.title}</h2>
              <p className="text-xs sm:text-sm text-[#8a8f98] leading-relaxed">{post.desc}</p>
            </Link>
          ))}
        </div>
      </div>
    </PageShell>
  );
}
