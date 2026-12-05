import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Layout } from '@/components/Layout';
import { Button } from '@/components/ui/button';
import { Seo } from '@/components/Seo';
import { pageTitle } from '@/config/seo';

const NotFound = () => {
  const { t } = useTranslation();

  return (
    <Layout>
      <Seo seo={{ title: pageTitle(t('seo.notFoundTitle')), description: t('notFound.text'), noindex: true }} />
      <section className="pt-40 pb-24 md:pt-48 md:pb-32">
        <div className="container-custom text-center max-w-xl">
          <p className="text-6xl font-heading font-bold text-primary mb-4">404</p>
          <h1 className="text-h2 text-foreground mb-4">{t('notFound.title')}</h1>
          <p className="text-lg text-muted-foreground mb-8">{t('notFound.text')}</p>
          <Button asChild>
            <Link to="/">{t('notFound.back')}</Link>
          </Button>
          <nav className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-2 text-primary">
            <Link to="/cjenovnik-usluga" className="hover:underline">{t('nav.services')}</Link>
            <Link to="/about" className="hover:underline">{t('nav.about')}</Link>
            <Link to="/blog" className="hover:underline">{t('nav.blog')}</Link>
            <Link to="/contact" className="hover:underline">{t('nav.contact')}</Link>
          </nav>
        </div>
      </section>
    </Layout>
  );
};

export default NotFound;
