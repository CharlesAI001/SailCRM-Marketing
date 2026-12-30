import { defineConfig } from 'astro/config';

if (typeof process.loadEnvFile === 'function') {
  try {
    process.loadEnvFile('.env');
  } catch {}
}

export default defineConfig({
  site: process.env.PUBLIC_SITE_URL || 'https://sailcrm.cn',
  trailingSlash: 'always',
  prefetch: {
    prefetchAll: true,
    defaultStrategy: 'hover',
  },
  devToolbar: { enabled: false },
});
