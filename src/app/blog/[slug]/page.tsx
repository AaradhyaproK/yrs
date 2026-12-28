import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import PageShell from '@/components/PageShell';
import Breadcrumbs from '@/components/Breadcrumbs';
import ToolsHub from '@/components/ToolsHub';
import { blogPostsData } from '@/content/blogPostsData';
import { buildJsonLd, buildPageMetadata } from '@/lib/seo';

const SLUGS = Object.keys(blogPostsData);

export function generateStaticParams() {
  return SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPostsData[slug];
  if (!post) return {};

  return buildPageMetadata({
    title: post.title,
    description: post.description,
    lang: 'en',
    currentPath: `/blog/${slug}/`,
    enOnly: true,
    ogType: 'article',
  });
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = blogPostsData[slug];
  if (!post) notFound();

  const faqJsonLd =
    post.faqs.length > 0
      ? {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: post.faqs.map((item) => ({
            '@type': 'Question',
            name: item.q,
            acceptedAnswer: { '@type': 'Answer', text: item.a },
          })),
        }
      : undefined;

  const breadcrumbs = [{ label: 'Guides', href: '/blog/' }, { label: post.breadcrumbLabel }];
  const schemas = buildJsonLd({
    title: post.title,
    description: post.description,
    lang: 'en',
    currentPath: `/blog/${slug}/`,
    pageType: 'article',
    breadcrumbs,
    extraSchemas: faqJsonLd ? [faqJsonLd] : [],
  });

  return (
    <PageShell lang="en" currentPath={`/blog/${slug}/`} schemas={schemas}>
      <div className="space-y-8">
        <Breadcrumbs lang="en" items={breadcrumbs} />

        <header className="space-y-3 max-w-3xl">
          <span className="inline-block text-[11px] font-mono uppercase tracking-wider text-[#5e6ad2]">
            {post.tag}
          </span>
          <h1 className="text-3xl sm:text-4xl font-semibold text-[#f7f8f8] tracking-tight">
            {post.heading}
          </h1>
          <p className="text-sm sm:text-base text-[#8a8f98] leading-relaxed">{post.subheading}</p>
        </header>

        <article className="bg-[#0f1011] border border-[#23252a] rounded-[12px] p-6 sm:p-10 space-y-6 text-sm text-[#d0d6e0] leading-relaxed">
          <div dangerouslySetInnerHTML={{ __html: post.articleHtml }} />

          {post.faqs.length > 0 && (
            <div className="space-y-3 pt-4 border-t border-[#18191a]">
              <h2 className="text-xl font-semibold text-[#f7f8f8] tracking-tight">
                Frequently Asked Questions
              </h2>
              <div className="space-y-3">
                {post.faqs.map((item, idx) => (
                  <div
                    key={idx}
                    className="p-4 bg-[#141516] border border-[#23252a] rounded-[8px] space-y-1.5"
                  >
                    <h3 className="font-medium text-[#f7f8f8] text-sm">{item.q}</h3>
                    <p className="text-xs sm:text-sm text-[#8a8f98]">{item.a}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </article>

        <ToolsHub lang="en" />
      </div>
    </PageShell>
  );
}
