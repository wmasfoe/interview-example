import type { APIRoute, GetStaticPaths } from 'astro';
import { indexingEnabled, publicPaths } from '../data/seo';

export const getStaticPaths: GetStaticPaths = () =>
  indexingEnabled(import.meta.env.SITE) ? [{ params: { sitemap: 'sitemap' } }] : [];

export const GET: APIRoute = ({ site }) => {
  if (!site) throw new Error('SITE_URL is required to generate a sitemap.');
  const entries = publicPaths.map((path) => `  <url><loc>${new URL(path, site).href}</loc></url>`);
  const xml = ['<?xml version="1.0" encoding="UTF-8"?>', '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">', ...entries, '</urlset>'].join('\n');
  return new Response(`${xml}\n`, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
