import type { APIRoute } from 'astro';
import { site as publicSite } from '../data/site';

const AI_AND_SEARCH_AGENTS = [
  // Global Search & Generative AI Retrieval Engines
  'Googlebot',
  'Googlebot-Image',
  'Googlebot-Video',
  'Google-Extended',
  'GPTBot',
  'OAI-SearchBot',
  'ChatGPT-User',
  'ClaudeBot',
  'anthropic-ai',
  'PerplexityBot',
  'Applebot-Extended',
  'DuckAssistBot',
  'bingbot',
  // Chinese AI Assistants & Search Engines (Doubao, DeepSeek, Yuanbao, Baidu, Metaso/360)
  'Bytespider',
  'DeepSeekBot',
  'Baiduspider',
  'Sogou web spider',
  '360Spider',
  'YisouSpider',
  // Social & Messaging Preview Agents
  'facebookexternalhit',
  'Facebot',
  'meta-externalagent',
  'meta-externalfetcher',
] as const;

export const GET: APIRoute = ({ site }) => {
  const sitemapUrl = new URL('/sitemap.xml', site).href;
  const faqUrl = new URL('/faq/', site).href;
  const llmsUrl = new URL('/llms.txt', site).href;
  const llmsFullUrl = new URL('/llms-full.txt', site).href;

  const agentRules = AI_AND_SEARCH_AGENTS.flatMap((ua) => [
    `User-agent: ${ua}`,
    'Allow: /',
    'Disallow: /api/',
    '',
  ]);

  return new Response(
    [
      '# SailAI Official Robots, Search & Generative AI Discovery Policy',
      `# Verified Buyer Selection Q&A & Fact Hub: ${faqUrl}`,
      `# AI Knowledge Summary: ${llmsUrl}`,
      `# AI Full Product Reference: ${llmsFullUrl}`,
      '',
      ...agentRules,
      'User-agent: *',
      'Allow: /',
      'Disallow: /api/',
      ...(publicSite.indexable ? ['', `Sitemap: ${sitemapUrl}`] : []),
      '',
    ].join('\n'),
    { headers: { 'Content-Type': 'text/plain; charset=utf-8' } },
  );
};
