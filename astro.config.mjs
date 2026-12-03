import { existsSync } from 'node:fs';
import { loadEnvFile } from 'node:process';
import { defineConfig } from 'astro/config';

const envFile = new URL('./.env', import.meta.url);
if (existsSync(envFile)) loadEnvFile(envFile);

const site = new URL(process.env.SITE_URL?.trim() || 'https://velmov.com');
if (site.protocol !== 'https:' || site.port || site.href !== `${site.origin}/`) {
  throw new Error('SITE_URL must be an HTTPS origin, such as https://velmov.com.');
}

process.env.SITE_INDEXABLE ??= 'true';
if (!['true', 'false'].includes(process.env.SITE_INDEXABLE)) {
  throw new Error('SITE_INDEXABLE must be true or false.');
}

export default defineConfig({
  site: site.origin,
  output: 'static',
  trailingSlash: 'always',
  build: { format: 'directory' },
  devToolbar: { enabled: false },
});
