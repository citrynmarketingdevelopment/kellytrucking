import type { Metadata } from 'next';
import { photos } from './photos';
import { services } from './content';

function configuredOrigin(value: string | undefined): string | undefined {
  if (!value?.trim()) return undefined;
  const url = new URL(value);
  if (url.protocol !== 'https:' || url.username || url.password || url.pathname !== '/' || url.search || url.hash) {
    throw new Error('SITE_URL must be an HTTPS origin without a path, credentials, query or fragment.');
  }
  return url.origin;
}

export const siteUrl = configuredOrigin(process.env.SITE_URL);
export const pages = {
  '/': {
    label: 'Home', type: 'WebPage',
    title: 'Kelly Trucking LLC | Rock, Gravel & Sand Hauling In Bakersfield',
    description: 'Rock, gravel, and sand hauling based in Bakersfield. Kelly Trucking coordinates trucking and aggregate supply for Kern County and California projects.',
  },
  '/services/': {
    label: 'Services', type: 'WebPage',
    title: 'Trucking & Aggregate Supply | Kelly Trucking LLC',
    description: 'Book trucking or source rock, gravel, and sand. Kelly Trucking coordinates aggregate supply and hauling around your material, route, and delivery schedule.',
  },
  '/contact/': {
    label: 'Contact', type: 'ContactPage',
    title: 'Contact Kelly Dispatch | Kelly Trucking LLC',
    description: 'Request trucking or aggregate supply for rock, gravel, and sand. Contact Kelly Trucking in Bakersfield at (661) 361-7640 or prepare a project inquiry for dispatch.',
  },
} as const;
export type PagePath = keyof typeof pages;

export function pageMetadata(path: PagePath): Metadata {
  const { title, description } = pages[path];
  const shareImage = siteUrl ? `${siteUrl}${photos.hero.src}` : undefined;
  return {
    title, description,
    robots: { index: Boolean(siteUrl), follow: true, 'max-image-preview': 'large' },
    ...(siteUrl ? { alternates: { canonical: new URL(path, siteUrl).href } } : {}),
    openGraph: {
      type: 'website', siteName: 'Kelly Trucking LLC', locale: 'en_US', title, description,
      ...(siteUrl ? { url: new URL(path, siteUrl).href } : {}),
      ...(shareImage ? { images: [{ url: shareImage, alt: photos.hero.alt }] } : {}),
    },
    twitter: { card: 'summary_large_image', title, description, ...(shareImage ? { images: [shareImage] } : {}) },
  };
}

export function structuredData(path: PagePath) {
  const { title, description, type, label } = pages[path];
  const absolute = (relative: string) => new URL(relative, siteUrl).href;
  const graph: object[] = [{
    '@type': 'Organization', name: 'Kelly Trucking LLC', telephone: '+1-661-361-7640',
    email: 'dispatch@kellytrucking.net',
    address: { '@type': 'PostalAddress', streetAddress: '21215 Kratzmeyer Rd', addressLocality: 'Bakersfield', addressRegion: 'CA', postalCode: '93314', addressCountry: 'US' },
    ...(siteUrl ? { '@id': absolute('/#organization'), url: absolute('/'), logo: absolute('/kelly-logo-original.svg'), image: absolute(photos.hero.src) } : {}),
    hasOfferCatalog: { '@type': 'OfferCatalog', name: 'Trucking And Aggregate Supply', itemListElement: services.map(service => ({
      '@type': 'Offer', itemOffered: { '@type': 'Service', name: service.title, description: service.description, ...(siteUrl ? { url: absolute('/services/') } : {}) },
    })) },
  }, {
    '@type': type, name: title, description, inLanguage: 'en-US',
    ...(siteUrl ? { '@id': absolute(path) + '#webpage', url: absolute(path), about: { '@id': absolute('/#organization') } } : {}),
  }];
  if (siteUrl) {
    graph.push({ '@type': 'WebSite', '@id': absolute('/#website'), name: 'Kelly Trucking LLC', url: absolute('/') });
    if (path !== '/') graph.push({ '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: absolute('/') },
      { '@type': 'ListItem', position: 2, name: label, item: absolute(path) },
    ] });
  }
  return { '@context': 'https://schema.org', '@graph': graph };
}
