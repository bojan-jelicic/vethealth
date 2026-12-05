/**
 * SEO source of truth, shared by the <Seo> component (runtime, via Helmet)
 * and the build-time generator in seo-static.plugin.ts (static head per route
 * + sitemap.xml). Keep this file free of "@/..." and JSON imports so the Vite
 * config can load it.
 */
export const SITE_URL = 'https://vethealth.ba';
export const SITE_NAME = 'VEThealth';
export const TITLE_SUFFIX = 'VEThealth Banja Luka';
export const DEFAULT_OG_IMAGE = '/og-image.jpg';
export const LOGO_URL = `${SITE_URL}/icons/vethealth-icon-512.png`;
export const SERVICES_PATH = '/cjenovnik-usluga';

export interface PageSeo {
  /** Route path starting with "/"; omitted for pages that must not be indexed. */
  path?: string;
  /** Full <title>. */
  title: string;
  description: string;
  /** Site-relative or absolute image URL. */
  image?: string | null;
  type?: 'website' | 'article';
  noindex?: boolean;
  jsonLd?: Record<string, unknown>[];
  /** Only a real, page-specific modification time; never a build date. */
  lastmod?: string;
}

export interface SeoStrings {
  homeTitle: string;
  homeDescription: string;
  servicesTitle: string;
  servicesDescription: string;
  aboutTitle: string;
  aboutDescription: string;
  blogTitle: string;
  blogDescription: string;
  contactTitle: string;
  contactDescription: string;
  breadcrumbHome: string;
  breadcrumbServices: string;
  breadcrumbBlog: string;
}

export interface SeoClinic {
  name?: string | null;
  phone?: string | null;
  email?: string | null;
  address?: string | null;
  working_hours?: { pon_pet?: string; sub?: string; ned?: string } | null;
  social_facebook?: string | null;
  social_instagram?: string | null;
}

export interface SeoService {
  name: string;
  slug?: string | null;
  description?: string | null;
  hero_image_url?: string | null;
  is_active?: boolean | null;
}

export interface SeoBlogPost {
  title: string;
  slug: string;
  excerpt?: string | null;
  hero_image_url?: string | null;
  author_name?: string | null;
  status?: string | null;
  published_at?: string | null;
  created_at?: string | null;
  updated_at?: string | null;
}

export const absoluteUrl = (pathOrUrl: string) =>
  /^https?:\/\//.test(pathOrUrl) ? pathOrUrl : `${SITE_URL}${pathOrUrl === '/' ? '/' : pathOrUrl}`;

export const pageTitle = (title: string) => `${title.trim()} | ${TITLE_SUFFIX}`;

/** Cuts a description at a word boundary so it fits a search result snippet. */
export const shortDescription = (text: string | null | undefined, max = 155) => {
  const clean = (text || '').replace(/\s+/g, ' ').trim();
  if (clean.length <= max) return clean;
  const cut = clean.slice(0, max - 1);
  const lastSpace = cut.lastIndexOf(' ');
  return `${cut.slice(0, lastSpace > 80 ? lastSpace : cut.length).replace(/[\s,;:–-]+$/, '')}…`;
};

const breadcrumbLd = (items: { name: string; path: string }[]) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map((item, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    name: item.name,
    item: absoluteUrl(item.path),
  })),
});

const hoursSpec = (days: string[], range?: string) => {
  const m = (range || '').match(/(\d{1,2}:\d{2})\s*[-–]\s*(\d{1,2}:\d{2})/);
  if (!m) return null;
  return { '@type': 'OpeningHoursSpecification', dayOfWeek: days, opens: m[1].padStart(5, '0'), closes: m[2].padStart(5, '0') };
};

export const clinicLd = (clinic: SeoClinic, description: string) => {
  const [street, city] = (clinic.address || '').split(',').map((s) => s.trim());
  const hours = [
    hoursSpec(['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], clinic.working_hours?.pon_pet),
    hoursSpec(['Saturday'], clinic.working_hours?.sub),
    hoursSpec(['Sunday'], clinic.working_hours?.ned),
  ].filter(Boolean);
  const sameAs = [clinic.social_facebook, clinic.social_instagram].filter(Boolean);
  return {
    '@context': 'https://schema.org',
    '@type': 'VeterinaryCare',
    '@id': `${SITE_URL}/#clinic`,
    name: clinic.name || SITE_NAME,
    alternateName: SITE_NAME,
    description,
    url: `${SITE_URL}/`,
    logo: LOGO_URL,
    image: absoluteUrl(DEFAULT_OG_IMAGE),
    ...(clinic.phone ? { telephone: clinic.phone.replace(/[^\d+]/g, '') } : {}),
    ...(clinic.email ? { email: clinic.email } : {}),
    ...(street
      ? {
          address: {
            '@type': 'PostalAddress',
            streetAddress: street,
            addressLocality: city || 'Banja Luka',
            addressCountry: 'BA',
          },
          hasMap: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(clinic.address || '')}`,
        }
      : {}),
    ...(hours.length ? { openingHoursSpecification: hours } : {}),
    ...(sameAs.length ? { sameAs } : {}),
  };
};

const websiteLd = () => ({
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${SITE_URL}/#website`,
  name: SITE_NAME,
  alternateName: TITLE_SUFFIX,
  url: `${SITE_URL}/`,
  inLanguage: 'sr',
});

export const homeSeo = (s: SeoStrings, clinic?: SeoClinic | null): PageSeo => ({
  path: '/',
  title: s.homeTitle,
  description: s.homeDescription,
  jsonLd: [websiteLd(), ...(clinic ? [clinicLd(clinic, s.homeDescription)] : [])],
});

export const servicesSeo = (s: SeoStrings): PageSeo => ({
  path: SERVICES_PATH,
  title: pageTitle(s.servicesTitle),
  description: s.servicesDescription,
});

export const aboutSeo = (s: SeoStrings): PageSeo => ({
  path: '/about',
  title: pageTitle(s.aboutTitle),
  description: s.aboutDescription,
});

export const blogSeo = (s: SeoStrings): PageSeo => ({
  path: '/blog',
  title: pageTitle(s.blogTitle),
  description: s.blogDescription,
});

export const contactSeo = (s: SeoStrings): PageSeo => ({
  path: '/contact',
  title: pageTitle(s.contactTitle),
  description: s.contactDescription,
});

export const serviceSeo = (s: SeoStrings, service: SeoService): PageSeo => {
  const path = `/services/${service.slug}`;
  const name = service.name.trim();
  return {
    path,
    title: pageTitle(name),
    description: shortDescription(service.description) || s.servicesDescription,
    image: service.hero_image_url,
    jsonLd: [
      breadcrumbLd([
        { name: s.breadcrumbHome, path: '/' },
        { name: s.breadcrumbServices, path: SERVICES_PATH },
        { name, path },
      ]),
    ],
  };
};

export const blogPostSeo = (s: SeoStrings, post: SeoBlogPost): PageSeo => {
  const path = `/blog/${post.slug}`;
  const published = post.published_at || post.created_at || undefined;
  // lastmod only when the post was really edited after publishing
  const modified = post.updated_at && post.updated_at !== published ? post.updated_at : undefined;
  const description = shortDescription(post.excerpt) || s.blogDescription;
  const image = post.hero_image_url ? absoluteUrl(post.hero_image_url) : absoluteUrl(DEFAULT_OG_IMAGE);
  return {
    path,
    title: pageTitle(post.title),
    description,
    image: post.hero_image_url,
    type: 'article',
    lastmod: modified,
    jsonLd: [
      {
        '@context': 'https://schema.org',
        '@type': 'BlogPosting',
        headline: post.title,
        description,
        image: [image],
        ...(published ? { datePublished: published } : {}),
        ...(modified ? { dateModified: modified } : {}),
        ...(post.author_name ? { author: { '@type': 'Person', name: post.author_name } } : {}),
        publisher: { '@type': 'Organization', name: SITE_NAME, logo: { '@type': 'ImageObject', url: LOGO_URL } },
        mainEntityOfPage: absoluteUrl(path),
        inLanguage: 'sr',
      },
      breadcrumbLd([
        { name: s.breadcrumbHome, path: '/' },
        { name: s.breadcrumbBlog, path: '/blog' },
        { name: post.title, path },
      ]),
    ],
  };
};

/** Every indexable public page; used for the static head files and sitemap.xml. */
export const allPublicPages = (
  s: SeoStrings,
  content: { clinic: SeoClinic; services: SeoService[]; blogPosts: SeoBlogPost[] },
): PageSeo[] => [
  homeSeo(s, content.clinic),
  servicesSeo(s),
  aboutSeo(s),
  blogSeo(s),
  contactSeo(s),
  ...content.services.filter((x) => x.slug && x.is_active !== false).map((x) => serviceSeo(s, x)),
  ...content.blogPosts.filter((p) => p.status === 'published').map((p) => blogPostSeo(s, p)),
];

const esc = (v: string) => v.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/**
 * Head tags as HTML. Tags carry data-rh so react-helmet-async takes them over
 * on the client instead of adding a second set.
 */
export const renderHeadTags = (seo: PageSeo): string => {
  const url = seo.path ? absoluteUrl(seo.path) : null;
  const image = absoluteUrl(seo.image || DEFAULT_OG_IMAGE);
  const rh = 'data-rh="true"';
  const lines = [
    `<title>${esc(seo.title)}</title>`,
    `<meta ${rh} name="description" content="${esc(seo.description)}" />`,
    seo.noindex ? `<meta ${rh} name="robots" content="noindex" />` : '',
    url ? `<link ${rh} rel="canonical" href="${url}" />` : '',
    `<meta ${rh} property="og:site_name" content="${SITE_NAME}" />`,
    `<meta ${rh} property="og:locale" content="sr_RS" />`,
    `<meta ${rh} property="og:type" content="${seo.type || 'website'}" />`,
    `<meta ${rh} property="og:title" content="${esc(seo.title)}" />`,
    `<meta ${rh} property="og:description" content="${esc(seo.description)}" />`,
    url ? `<meta ${rh} property="og:url" content="${url}" />` : '',
    `<meta ${rh} property="og:image" content="${esc(image)}" />`,
    `<meta ${rh} name="twitter:card" content="summary_large_image" />`,
    `<meta ${rh} name="twitter:title" content="${esc(seo.title)}" />`,
    `<meta ${rh} name="twitter:description" content="${esc(seo.description)}" />`,
    `<meta ${rh} name="twitter:image" content="${esc(image)}" />`,
    ...(seo.jsonLd || []).map(
      (ld) => `<script ${rh} type="application/ld+json">${JSON.stringify(ld).replace(/</g, '\\u003c')}</script>`,
    ),
  ];
  return lines.filter(Boolean).join('\n    ');
};
