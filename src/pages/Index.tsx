import { Layout } from '@/components/Layout';
import { Hero } from '@/components/Hero';
import { Services } from '@/components/Services';
import { PetShop } from '@/components/PetShop';
import { About } from '@/components/About';
import { Testimonials } from '@/components/Testimonials';
import { Contact } from '@/components/Contact';
import { FAQ } from '@/components/FAQ';
import { FEATURES } from '@/config/features';
import { Seo, useSeoStrings } from '@/components/Seo';
import { homeSeo } from '@/config/seo';
import { useClinicSettings } from '@/hooks/useClinicSettings';

const Index = () => {
  const seoStrings = useSeoStrings();
  const { data: clinic } = useClinicSettings();
  return (
    <Layout>
      <Seo seo={homeSeo(seoStrings, clinic)} />
      <Hero />
      <Services />
      {FEATURES.publicPetShop && <PetShop />}
      <About />
      <Testimonials />
      <FAQ />
      <Contact />
    </Layout>
  );
};

export default Index;
