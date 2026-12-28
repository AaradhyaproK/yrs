import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';
import { marked } from 'marked';
import type { SupportedLocale } from '@/i18n/utils';

export interface EditorialFaq {
  q: string;
  a: string;
}

export interface EditorialData {
  title: string;
  description: string;
  lang: string;
  author: string;
  lastUpdated: string;
  faq: EditorialFaq[];
  html: string;
}

export function getEditorialEntry(lang: SupportedLocale): EditorialData | null {
  const filePath = path.join(process.cwd(), 'src', 'content', 'editorial', `${lang}.mdx`);
  const fallbackPath = path.join(process.cwd(), 'src', 'content', 'editorial', 'en.mdx');
  const targetPath = fs.existsSync(filePath) ? filePath : fallbackPath;

  if (!fs.existsSync(targetPath)) {
    return null;
  }

  const raw = fs.readFileSync(targetPath, 'utf-8');
  const { data, content } = matter(raw);
  const html = marked.parse(content, { async: false }) as string;

  return {
    title: String(data.title || ''),
    description: String(data.description || ''),
    lang: String(data.lang || lang),
    author: String(data.author || 'Chronometry & Technical Editorial Desk'),
    lastUpdated: String(data.lastUpdated || '2026-11-09'),
    faq: Array.isArray(data.faq) ? data.faq : [],
    html,
  };
}
