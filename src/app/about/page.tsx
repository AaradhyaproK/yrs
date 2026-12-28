import type { Metadata } from 'next';
import InfoPageView from '@/components/InfoPageView';
import { englishInfoPages } from '@/content/infoPagesData';
import { buildPageMetadata } from '@/lib/seo';

const page = englishInfoPages['about'];

export const metadata: Metadata = buildPageMetadata({
  title: page.title,
  description: page.description,
  lang: 'en',
  currentPath: '/about/',
  noindex: page.noindex,
});

export default function Page() {
  return <InfoPageView slug="about" lang="en" />;
}
