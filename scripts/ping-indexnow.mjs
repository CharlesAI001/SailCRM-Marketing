import fs from 'node:fs';
import path from 'node:path';

if (typeof process.loadEnvFile === 'function') {
  try {
    process.loadEnvFile('.env');
  } catch {}
}

const INDEXNOW_KEY = 'b8e4c9a27f1d46e39c50a182d7f3e641';
const siteUrl = new URL(process.env.PUBLIC_SITE_URL || 'https://sailcrm.cn');
const sitemapPath = path.resolve(process.cwd(), 'dist/sitemap.xml');

if (!fs.existsSync(sitemapPath)) {
  throw new Error('dist/sitemap.xml not found. Run `pnpm build:prod` first.');
}

const xml = fs.readFileSync(sitemapPath, 'utf8');
const urlList = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);

if (urlList.length === 0) {
  throw new Error('dist/sitemap.xml contains 0 URLs. Ensure PUBLIC_INDEXABLE=true before pinging IndexNow.');
}

const payload = {
  host: siteUrl.hostname,
  key: INDEXNOW_KEY,
  keyLocation: new URL(`/${INDEXNOW_KEY}.txt`, siteUrl).href,
  urlList,
};

console.log(`Submitting ${urlList.length} canonical URLs for ${payload.host} to IndexNow (Bing / ChatGPT Search / Copilot)...`);

const response = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify(payload),
});

if (!response.ok) {
  const errText = await response.text().catch(() => '');
  throw new Error(`IndexNow submission returned HTTP ${response.status}: ${errText}`);
}

console.log(`IndexNow submission succeeded (HTTP ${response.status}).`);
