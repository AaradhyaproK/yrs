import PageShell from '@/components/PageShell';
import Breadcrumbs from '@/components/Breadcrumbs';
import { englishInfoPages } from '@/content/infoPagesData';
import { getTranslations, type SupportedLocale } from '@/i18n/utils';
import { buildJsonLd } from '@/lib/seo';

interface InfoPageViewProps {
  slug: string;
  lang: SupportedLocale;
  titleOverride?: string;
  descriptionOverride?: string;
  htmlOverride?: string;
}

export default function InfoPageView({
  slug,
  lang,
  titleOverride,
  descriptionOverride,
  htmlOverride,
}: InfoPageViewProps) {
  const t = getTranslations(lang);
  const enPage = englishInfoPages[slug];
  const title = titleOverride || enPage.title;
  const description = descriptionOverride || enPage.description;
  const noindex = enPage.noindex;
  const currentPath = lang === 'en' ? `/${slug}/` : `/${lang}/${slug}/`;

  const navLabelMap: Record<string, string> = {
    about: t.nav.about,
    contact: t.nav.contact,
    cookies: t.nav.cookies,
    methodology: t.nav.methodology,
    privacy: t.nav.privacy,
    terms: t.nav.terms,
    updates: t.nav.updates,
  };

  const breadcrumbs = [{ label: navLabelMap[slug] || title }];
  const schemas = buildJsonLd({
    title,
    description,
    lang,
    currentPath,
    pageType: 'webpage',
    noindex,
    breadcrumbs,
  });

  return (
    <PageShell lang={lang} currentPath={currentPath} schemas={schemas}>
      <div className="space-y-6">
        <Breadcrumbs lang={lang} items={breadcrumbs} />
        <div dangerouslySetInnerHTML={{ __html: htmlOverride || enPage.html }} />
      </div>
    </PageShell>
  );
}
