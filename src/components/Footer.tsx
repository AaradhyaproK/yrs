import Link from 'next/link';
import { getTranslations, getLocalizedPath, type SupportedLocale } from '@/i18n/utils';

interface FooterProps {
  lang: SupportedLocale;
}

export default function Footer({ lang }: FooterProps) {
  const t = getTranslations(lang);

  const links = [
    { href: getLocalizedPath('tools', lang), label: t.nav.tools },
    { href: '/blog/', label: 'Guides' },
    { href: getLocalizedPath('about', lang), label: t.nav.about },
    { href: getLocalizedPath('contact', lang), label: t.nav.contact },
    { href: getLocalizedPath('updates', lang), label: t.nav.updates },
    { href: getLocalizedPath('privacy', lang), label: t.nav.privacy },
    { href: getLocalizedPath('terms', lang), label: t.nav.terms },
    { href: getLocalizedPath('cookies', lang), label: t.nav.cookies },
    { href: getLocalizedPath('methodology', lang), label: t.nav.methodology },
  ];

  return (
    <footer className="mt-20 border-t border-[#23252a] bg-[#010102] py-12 sm:py-16 text-xs text-[#8a8f98]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 space-y-8">
        <nav aria-label="Trust & Policy" className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="hover:text-[#f7f8f8] font-normal transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5e6ad2] rounded-[4px] px-1 py-0.5"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="text-center max-w-2xl mx-auto space-y-3 text-[#62666d] text-[12px] leading-relaxed">
          <div className="flex items-center justify-center gap-2 text-[#8a8f98]">
            <svg
              className="w-3.5 h-3.5 text-[#5e6ad2]"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.75}
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M16.5 10.5V6.75a4.5 4.5 0 1 0-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 0 0 2.25-2.25v-6.75a2.25 2.25 0 0 0-2.25-2.25H6.75a2.25 2.25 0 0 0-2.25 2.25v6.75a2.25 2.25 0 0 0 2.25 2.25Z"
              />
            </svg>
            <span className="font-medium text-[#d0d6e0]">Zero Data Retention Guarantee</span>
          </div>
          <p>
            Calculations execute 100% locally in your browser. Birthdates and target dates are never stored, logged, or transmitted across any network.
          </p>
          <p className="text-[11px] text-[#62666d]">
            Legal Notice: Chronological thresholds and statutory milestones vary across jurisdictions. Always consult official government gazettes for legal and administrative requirements.
          </p>
          <p className="pt-2 text-[11px] font-mono text-[#62666d]">
            &copy; {new Date().getFullYear()} YearsDays (yearsdays.com). All rights reserved. Engineered with discrete calendar mathematics.
          </p>
        </div>
      </div>
    </footer>
  );
}
