import { company } from './company';
import { productPath, products } from './catalog';

export type Crumb = { label: string; path: string };

export const publicPaths = ['/', '/products/', ...products.map(({ slug }) => productPath(slug)), '/about/', '/contact/'];

export const indexingEnabled = (site: URL | string | undefined) =>
  Boolean(site && import.meta.env.PROD && import.meta.env.SITE_INDEXABLE === 'true');

export function organizationSchema(site: URL) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': new URL('/#organization', site).href,
    name: company.name,
    alternateName: [company.brand, company.alternateName],
    url: new URL('/', site).href,
    description: company.description,
    ...(!company.demonstration && { email: company.salesEmail, telephone: company.salesPhone }),
  };
}

export function breadcrumbSchema(site: URL, crumbs: Crumb[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map(({ label, path }, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: label,
      item: new URL(path, site).href,
    })),
  };
}
