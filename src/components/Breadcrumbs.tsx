import Link from 'next/link';
import { getTranslations, getLocalizedPath, type SupportedLocale } from '@/i18n/utils';

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbsProps {
  lang: SupportedLocale;
  items: BreadcrumbItem[];
}

export default function Breadcrumbs({ lang, items }: BreadcrumbsProps) {
  const t = getTranslations(lang);
  const homePath = getLocalizedPath('', lang);

  const allItems: BreadcrumbItem[] = [
    { label: t.nav.home, href: homePath },
    ...items,
  ];

  return (
    <nav aria-label="Breadcrumb" className="py-2 text-xs text-[#8a8f98]">
      <ol className="flex flex-wrap items-center gap-1.5 list-none p-0 m-0">
        {allItems.map((item, index) => {
          const isLast = index === allItems.length - 1;
          return (
            <li key={`${item.label}-${index}`} className="flex items-center gap-1.5">
              {index > 0 && (
                <span className="text-[#62666d] select-none text-[10px]" aria-hidden="true">
                  /
                </span>
              )}
              {isLast || !item.href ? (
                <span className="font-medium text-[#f7f8f8]">{item.label}</span>
              ) : (
                <Link
                  href={item.href}
                  className="text-[#8a8f98] hover:text-[#f7f8f8] transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#5e6ad2] rounded"
                >
                  <span>{item.label}</span>
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
