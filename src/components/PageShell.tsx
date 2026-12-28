import type { ReactNode } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import CookieConsent from '@/components/CookieConsent';
import LanguageBanner from '@/components/LanguageBanner';
import type { SupportedLocale } from '@/i18n/utils';

interface PageShellProps {
  lang: SupportedLocale;
  currentPath?: string;
  schemas?: Record<string, unknown>[];
  children: ReactNode;
}

export default function PageShell({
  lang,
  currentPath = '/',
  schemas = [],
  children,
}: PageShellProps) {
  return (
    <>
      {schemas.map((schema, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
      <LanguageBanner currentLang={lang} currentPath={currentPath} />
      <Header lang={lang} currentPath={currentPath} />
      <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-8">
        {children}
      </main>
      <CookieConsent lang={lang} />
      <Footer lang={lang} />
    </>
  );
}
