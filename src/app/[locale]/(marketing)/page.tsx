import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import Hero from '@/components/Hero';
import { PhilosophySection } from '@/components/PhilosophySection';
import { getFeaturedProduct } from '@/libs/shopify';

type IndexPageProps = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata(props: IndexPageProps): Promise<Metadata> {
  const { locale } = await props.params;
  const t = await getTranslations({ locale, namespace: 'Index' });

  return {
    title: t('meta_title'),
    description: t('meta_description'),
  };
}

export default async function IndexPage(props: IndexPageProps) {
  const { locale } = await props.params;
  setRequestLocale(locale);

  // Data fetching — swap getFeaturedProduct() implementation for Shopify when ready
  const featuredProduct = await getFeaturedProduct();

  return (
    <>
      {/* ── Hero + trust bar ── */}
      <Hero />

      {/* ── The O&H philosophy ── */}
      <PhilosophySection product={featuredProduct} />
    </>
  );
}
