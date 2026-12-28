'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { getLocalizedPath, type SupportedLocale } from '@/i18n/utils';

interface LanguageBannerProps {
  currentLang: SupportedLocale;
  currentPath?: string;
}

export default function LanguageBanner({
  currentLang,
  currentPath = '/',
}: LanguageBannerProps) {
  const [suggestion, setSuggestion] = useState<{
    message: string;
    linkText: string;
    href: string;
  } | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (sessionStorage.getItem('dismiss_lang_banner')) return;

    const browserLang = (navigator.language || '').toLowerCase();
    if (currentLang !== 'es' && browserLang.startsWith('es')) {
      setSuggestion({
        message: '¿Prefieres usar la versión en español?',
        linkText: 'Ver en Español',
        href: getLocalizedPath(currentPath, 'es'),
      });
    } else if (currentLang !== 'pt' && browserLang.startsWith('pt')) {
      setSuggestion({
        message: 'Prefere navegar na versão em português?',
        linkText: 'Ver em Português',
        href: getLocalizedPath(currentPath, 'pt'),
      });
    }
  }, [currentLang, currentPath]);

  if (!suggestion) return null;

  return (
    <div
      id="language-suggestion-banner"
      className="bg-[#0f1011] border-b border-[#23252a] py-2 px-4 text-xs text-[#f7f8f8]"
      role="region"
      aria-label="Language Suggestion"
    >
      <div className="max-w-5xl mx-auto flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <svg
            className="w-3.5 h-3.5 text-[#5e6ad2]"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.75}
            viewBox="0 0 24 24"
          >
            <circle cx="12" cy="12" r="10" />
            <path
              d="M12 2a14.5 14.5 0 0 0 0 20M12 2a14.5 14.5 0 0 1 0 20M2 12h20"
              strokeLinecap="round"
            />
          </svg>
          <span className="text-[#d0d6e0]">{suggestion.message}</span>
        </div>
        <div className="flex items-center gap-3">
          <Link
            href={suggestion.href}
            className="font-medium text-[#5e6ad2] hover:text-[#828fff] underline underline-offset-2"
          >
            {suggestion.linkText}
          </Link>
          <button
            type="button"
            onClick={() => {
              sessionStorage.setItem('dismiss_lang_banner', '1');
              setSuggestion(null);
            }}
            className="text-[#8a8f98] hover:text-[#f7f8f8] font-mono text-xs px-1.5 py-0.5 rounded-[4px] hover:bg-[#141516] transition-colors"
            aria-label="Dismiss language suggestion"
          >
            <svg
              className="w-3.5 h-3.5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
