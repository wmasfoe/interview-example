import { existsSync } from 'node:fs';
import { loadEnvFile } from 'node:process';
import { defineConfig } from 'astro/config';

const envFile = new URL('./.env', import.meta.url);
if (existsSync(envFile)) loadEnvFile(envFile);

const configuredSite = process.env.SITE_URL?.trim();
let site;
if (configuredSite) {
  const url = new URL(configuredSite);
  if (url.protocol !== 'https:' || url.username || url.password || url.href !== `${url.origin}/`) {
    throw new Error('SITE_URL must be an HTTPS origin, such as https://www.example.com.');
  }
  site = url.origin;
}
if (process.env.SITE_INDEXABLE === 'true' && !site) {
  throw new Error('Set SITE_URL before enabling indexing.');
}

export default defineConfig({
  ...(site ? { site } : {}),
  output: 'static',
  trailingSlash: 'always',
  build: { format: 'directory' },
  devToolbar: { enabled: false },
});
