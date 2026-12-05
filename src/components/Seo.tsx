import { Helmet } from 'react-helmet-async';
import { useTranslation } from 'react-i18next';
import { absoluteUrl, DEFAULT_OG_IMAGE, SITE_NAME, type PageSeo, type SeoStrings } from '@/config/seo';

/** Translated SEO strings for the builders in src/config/seo.ts. */
export const useSeoStrings = (): SeoStrings => {
  const { t } = useTranslation();
  return {
    homeTitle: t('seo.homeTitle'),
    homeDescription: t('seo.homeDescription'),
    servicesTitle: t('seo.servicesTitle'),
    servicesDescription: t('seo.servicesDescription'),
    aboutTitle: t('seo.aboutTitle'),
    aboutDescription: t('seo.aboutDescription'),
    blogTitle: t('seo.blogTitle'),
    blogDescription: t('seo.blogDescription'),
    contactTitle: t('seo.contactTitle'),
    contactDescription: t('seo.contactDescription'),
    breadcrumbHome: t('nav.home'),
    breadcrumbServices: t('nav.services'),
    breadcrumbBlog: t('nav.blog'),
  };
};

/** Per-page head: same tag set as renderHeadTags() writes into the static files. */
export const Seo = ({ seo }: { seo: PageSeo }) => {
  const url = seo.path ? absoluteUrl(seo.path) : null;
  const image = absoluteUrl(seo.image || DEFAULT_OG_IMAGE);
  return (
    <Helmet>
      <title>{seo.title}</title>
      <meta name="description" content={seo.description} />
      {seo.noindex && <meta name="robots" content="noindex" />}
      {url && <link rel="canonical" href={url} />}
      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:locale" content="sr_RS" />
      <meta property="og:type" content={seo.type || 'website'} />
      <meta property="og:title" content={seo.title} />
      <meta property="og:description" content={seo.description} />
      {url && <meta property="og:url" content={url} />}
      <meta property="og:image" content={image} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={seo.title} />
      <meta name="twitter:description" content={seo.description} />
      <meta name="twitter:image" content={image} />
      {(seo.jsonLd || []).map((ld, i) => (
        <script key={i} type="application/ld+json">
          {JSON.stringify(ld)}
        </script>
      ))}
    </Helmet>
  );
};
