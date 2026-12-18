import fs from 'node:fs';
import path from 'node:path';

const DIST_DIR = path.resolve(process.cwd(), 'dist');
const LIVE_MODE = process.argv.includes('--live') || process.env.LIVE_AUDIT === 'true';
const CANONICAL_ORIGIN = 'https://yearsdays.com';

const REDIRECT_TEST_URLS = [
  'https://www.yearsdays.com/',
  'http://yearsdays.com/',
  'http://www.yearsdays.com/',
  'https://yearsdays.com/tools/days-alive/',
  'https://yearsdays.com/es/tools/days-alive/',
  'https://yearsdays.com/pt/tools/days-alive/',
  'https://yearsdays.com/days-alive',
  'https://yearsdays.com/days-alive/',
  'https://yearsdays.com/this-page-does-not-exist/',
];

let errors = 0;
function fail(msg) {
  console.error(`❌ ${msg}`);
  errors++;
}
function pass(msg) {
  console.log(`✓ ${msg}`);
}

async function runLiveAudit() {
  console.log('=== LIVE DOMAIN REDIRECT & STATUS CHECK ===');
  for (const url of REDIRECT_TEST_URLS) {
    const res = await fetch(url, { redirect: 'manual' });
    const loc = res.headers.get('location') || '-';
    console.log(`${url} | status=${res.status} | location=${loc}`);
    if (url.includes('this-page-does-not-exist')) {
      if (res.status !== 404) fail(`Expected 404 for ${url}, got ${res.status}`);
    } else if (url === 'https://yearsdays.com/days-alive/') {
      if (res.status !== 200) fail(`Expected 200 for ${url}, got ${res.status}`);
    } else {
      if (res.status !== 301) fail(`Expected 301 for ${url}, got ${res.status}`);
    }
  }

  console.log('\n=== LIVE SITEMAP AUDIT (https://yearsdays.com/sitemap-0.xml) ===');
  const smRes = await fetch(`${CANONICAL_ORIGIN}/sitemap-0.xml`);
  if (smRes.status !== 200) {
    fail(`Failed to fetch live sitemap-0.xml: status ${smRes.status}`);
    process.exit(1);
  }
  const smXml = await smRes.text();
  const locs = [...smXml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  console.log(`Total URLs in live sitemap-0.xml: ${locs.length}\n`);
  console.log('URL | Status | Canonical | Robots | Title | Flags');
  console.log('---|---|---|---|---|---');

  const seenTitles = new Map();
  for (const url of locs) {
    const res = await fetch(url, { redirect: 'manual' });
    const html = await res.text();
    const canon = html.match(/<link\s+rel=["']canonical["']\s+href=["']([^"']*)["']/i)?.[1] || 'MISSING';
    const robots = html.match(/<meta\s+name=["']robots["']\s+content=["']([^"']*)["']/i)?.[1] || 'MISSING';
    const title = (html.match(/<title>([^<]*)<\/title>/i)?.[1] || 'MISSING').trim();
    const flags = [];

    if (res.status !== 200) flags.push(`STATUS_${res.status}`);
    if (canon !== url) flags.push('CANONICAL_MISMATCH');
    if (!robots.includes('index') || !robots.includes('follow')) flags.push('ROBOTS_NOT_INDEX');
    if (seenTitles.has(title)) {
      flags.push(`DUPLICATE_TITLE(${seenTitles.get(title)})`);
    } else {
      seenTitles.set(title, url);
    }

    if (flags.length > 0) errors += flags.length;
    console.log(`${url} | ${res.status} | ${canon} | ${robots} | ${title} | ${flags.length ? flags.join(',') : 'OK'}`);
  }

  console.log(`\nLive SEO Audit completed with ${errors} error(s).`);
  process.exit(errors > 0 ? 1 : 0);
}

async function runLocalAudit() {
  if (!fs.existsSync(DIST_DIR)) {
    console.error('dist/ directory missing. Run npm run build first.');
    process.exit(1);
  }

  const workerPath = path.resolve(process.cwd(), 'src/worker.ts');
  if (!fs.existsSync(workerPath)) {
    fail('src/worker.ts is missing');
  } else {
    const workerText = fs.readFileSync(workerPath, 'utf8');
    if (
      workerText.includes("url.protocol === 'http:'") &&
      workerText.includes("url.hostname === 'www.yearsdays.com'") &&
      workerText.includes('https://yearsdays.com') &&
      workerText.includes('301')
    ) {
      pass('Worker host & protocol 301 redirects verified in src/worker.ts');
    } else {
      fail('src/worker.ts is missing http/www -> https://yearsdays.com 301 redirect');
    }
  }

  const redirectsPath = path.join(DIST_DIR, '_redirects');
  if (!fs.existsSync(redirectsPath)) {
    fail('dist/_redirects is missing');
  } else {
    const redirectsText = fs.readFileSync(redirectsPath, 'utf8');
    if (/^https?:\/\//m.test(redirectsText)) {
      fail('dist/_redirects contains full http:// or https:// rules (not supported by Cloudflare Workers Assets)');
    } else {
      pass('dist/_redirects contains only path-based rules');
    }
  }

  const sitemap0Path = path.join(DIST_DIR, 'sitemap-0.xml');
  const sitemap0 = fs.readFileSync(sitemap0Path, 'utf8');
  const sitemapLocs = [...sitemap0.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  pass(`Local sitemap-0.xml contains ${sitemapLocs.length} URLs`);

  console.log(`\nLocal SEO Audit Check completed with ${errors} error(s).`);
  process.exit(errors > 0 ? 1 : 0);
}

if (LIVE_MODE) {
  await runLiveAudit();
} else {
  await runLocalAudit();
}
