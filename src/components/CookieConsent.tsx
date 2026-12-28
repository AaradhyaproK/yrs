'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { getTranslations, getLocalizedPath, type SupportedLocale } from '@/i18n/utils';

interface CookieConsentProps {
  lang: SupportedLocale;
}

export default function CookieConsent({ lang }: CookieConsentProps) {
  const [visible, setVisible] = useState(false);
  const t = getTranslations(lang);
  const cookiesPath = getLocalizedPath('cookies', lang);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const consent = localStorage.getItem('user_consent_status');
    if (!consent) {
      const timer = setTimeout(() => setVisible(true), 500);
      return () => clearTimeout(timer);
    }
  }, []);

  if (!visible) return null;

  return (
    <div
      id="cookie-consent-banner"
      role="region"
      aria-label={t.cookie.heading}
      className="fixed bottom-0 inset-x-0 z-50 p-4 bg-[#0f1011]/95 border-t border-[#23252a] shadow-2xl backdrop-blur-md transition-transform duration-300 text-[#d0d6e0]"
    >
      <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="text-xs space-y-1">
          <div className="font-semibold text-[#f7f8f8] flex items-center gap-1.5">
            <svg
              className="w-4 h-4 text-[#5e6ad2]"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.75}
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M9 12.75 11.25 15 15 9.75m-3-7.036A11.959 11.959 0 0 1 3.598 6 11.99 11.99 0 0 0 3 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285Z"
              />
            </svg>
            <span>{t.cookie.heading}</span>
          </div>
          <p className="max-w-2xl leading-relaxed text-[#8a8f98]">
            {t.cookie.text}{' '}
            <Link
              href={cookiesPath}
              className="underline font-medium text-[#5e6ad2] hover:text-[#828fff] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#5e6ad2] rounded"
            >
              {t.cookie.learnMore}
            </Link>
          </p>
        </div>
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            id="cookie-accept-btn"
            type="button"
            onClick={() => {
              localStorage.setItem('user_consent_status', 'essential_accepted');
              setVisible(false);
            }}
            className="px-4 py-2 text-xs font-medium rounded-[8px] bg-[#5e6ad2] hover:bg-[#828fff] text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5e6ad2]"
          >
            {t.cookie.accept}
          </button>
        </div>
      </div>
    </div>
  );
}
