'use client';

import { useRouter } from 'next/navigation';
import { LOCALES, type SupportedLocale, getLocalizedPath } from '@/i18n/utils';

interface LanguageSwitcherProps {
  currentLang: SupportedLocale;
  currentPath?: string;
}

const LAUNCH_LANGS: SupportedLocale[] = ['en', 'es', 'pt'];

export default function LanguageSwitcher({
  currentLang,
  currentPath = '/',
}: LanguageSwitcherProps) {
  const router = useRouter();
  const currentInfo = LOCALES[currentLang] || { nativeName: currentLang.toUpperCase() };

  return (
    <div className="relative inline-block text-left shrink-0" id="language-switcher">
      <label htmlFor="lang-select" className="sr-only">
        Select Language
      </label>

      <div className="flex items-center gap-1 sm:gap-1.5 h-8 px-2 sm:px-2.5 rounded-[6px] border border-[#23252a] [html.light_&]:border-[#dbe0e8] bg-[#0f1011] [html.light_&]:bg-[#edf1f5] text-xs font-medium text-[#f7f8f8] [html.light_&]:text-[#0f1011] shadow-sm hover:border-[#34343a] [html.light_&]:hover:border-[#cdd3dd] transition-colors pointer-events-none">
        <svg
          className="w-3.5 h-3.5 text-[#8a8f98] [html.light_&]:text-[#6b7280] shrink-0"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.75}
            d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129"
          />
        </svg>
        <span className="sm:hidden font-semibold tracking-wide uppercase text-[11px] text-[#f7f8f8] [html.light_&]:text-[#0f1011]">
          {currentLang}
        </span>
        <span className="hidden sm:inline font-medium text-xs text-[#f7f8f8] [html.light_&]:text-[#0f1011]">
          {currentInfo.nativeName}
        </span>
        <svg
          className="w-3 h-3 text-[#8a8f98] [html.light_&]:text-[#6b7280] shrink-0 opacity-70"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5" />
        </svg>
      </div>

      <select
        id="lang-select"
        aria-label="Change Language"
        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer text-base"
        value={getLocalizedPath(currentPath, currentLang)}
        onChange={(e) => {
          if (e.target.value) {
            router.push(e.target.value);
          }
        }}
      >
        {LAUNCH_LANGS.map((lang) => {
          const info = LOCALES[lang];
          if (!info) return null;
          const targetUrl = getLocalizedPath(currentPath, lang);
          return (
            <option key={lang} value={targetUrl}>
              {info.nativeName}
            </option>
          );
        })}
      </select>
    </div>
  );
}
