// ─────────────────────────────────────────────────────────────────────────────
// SCHEMA.ORG JSON-LD BUILDERS
//
// Every structured-data object on the site is generated from the same single
// source of truth as the visible content (`site.ts`), so search engines and AI
// models (ChatGPT, Claude, Gemini, Perplexity, ...) always extract facts that
// match the page exactly.
// ─────────────────────────────────────────────────────────────────────────────

import { site } from './site';

/** Production origin from `astro.config.mjs` (`site`). */
const ORIGIN = import.meta.env.SITE ?? site.url;
/** Base path from `astro.config.mjs` (`base`), without trailing slash. */
const BASE = (import.meta.env.BASE_URL ?? '/').replace(/\/+$/, '');
/** Absolute root of the deployed site, always with a trailing slash. */
export const SITE_ROOT = `${ORIGIN}${BASE}/`;
/**
 * Absolute URL for a root-relative path (e.g. '/services' or '/og-image.png').
 * Directory-style routes get a trailing slash (matching canonical URLs);
 * files with an extension (images, sitemap, llms.txt) do not.
 */
export const pageUrl = (path: string): string => {
  const clean = String(path).replace(/^\/+/, '');
  if (clean === '') return SITE_ROOT;
  // Split off any ?query or #fragment so the path part can be inspected alone.
  const cut = Math.min(
    ...[
      ...(clean.indexOf('#') >= 0 ? [clean.indexOf('#')] : []),
      ...(clean.indexOf('?') >= 0 ? [clean.indexOf('?')] : []),
      clean.length,
    ],
  );
  const pathOnly = clean.slice(0, cut).replace(/\/+$/, '');
  const suffix = clean.slice(cut);
  const lastSegment = pathOnly.split('/').filter(Boolean).pop() ?? '';
  const hasExtension = /\.[a-z0-9]+$/i.test(lastSegment);
  const trailing = pathOnly === '' || hasExtension ? '' : '/';
  return `${SITE_ROOT}${pathOnly}${trailing}${suffix}`;
};

const ORG_ID = `${SITE_ROOT}#organization`;
const founded = site.about.facts.find((fact) => fact.label === 'Founded')?.value;

/** The business itself — embedded on every page. */
export function organizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': ['Organization', 'ProfessionalService'],
    '@id': ORG_ID,
    name: site.name,
    description: site.description,
    url: SITE_ROOT,
    email: site.email,
    telephone: site.phone,
    slogan: site.tagline,
    ...(founded && { foundingDate: founded }),
    ...(site.priceRange && { priceRange: site.priceRange }),
    ...(site.postalAddress && {
      address: {
        '@type': 'PostalAddress',
        ...site.postalAddress,
      },
    }),
    sameAs: site.socials.map((social) => social.href),
  };
}

/** The website — embedded on every page. */
export function websiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE_ROOT}#website`,
    url: SITE_ROOT,
    name: site.name,
    description: site.description,
    inLanguage: 'en',
    publisher: { '@id': ORG_ID },
  };
}

/** Services page — machine-readable list of what the business sells. */
export function servicesSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    '@id': `${pageUrl('services')}#services`,
    name: `Services — ${site.name}`,
    itemListElement: site.services.map((service, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      item: {
        '@type': 'Service',
        name: service.title,
        description: service.description,
        provider: { '@id': ORG_ID },
        url: pageUrl(`services#s-${String(index + 1).padStart(2, '0')}`),
      },
    })),
  };
}

/** FAQ — the single most important block for answer-engine optimization. */
export function faqSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    '@id': `${pageUrl('services')}#faq`,
    mainEntity: site.faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}

/** About page — one Person node per team member. */
export function teamSchemas() {
  return site.team.map((member) => ({
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: member.name,
    jobTitle: member.role,
    description: member.bio,
    worksFor: { '@id': ORG_ID },
  }));
}

/** Contact page. */
export function contactPageSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    name: `Contact — ${site.name}`,
    url: pageUrl('contact'),
    mainEntity: { '@id': ORG_ID },
    ...(site.postalAddress && {
      about: {
        '@type': 'ProfessionalService',
        '@id': ORG_ID,
        name: site.name,
        email: site.email,
        telephone: site.phone,
        address: {
          '@type': 'PostalAddress',
          ...site.postalAddress,
        },
      },
    }),
  };
}

/** Breadcrumb trail for subpages (Home → …). */
export function breadcrumbSchema(items: { name: string; href: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [{ name: 'Home', href: '/' }, ...items].map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: pageUrl(item.href),
    })),
  };
}
