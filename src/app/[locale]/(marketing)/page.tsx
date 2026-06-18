import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import Image from 'next/image';
import { Link } from '@/libs/I18nNavigation';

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

  return (
    <>
      {/* ── Hero section ── */}
      <section className="relative min-h-[85vh] w-full overflow-hidden bg-bg-primary">
        {/* Full-bleed background image */}
        <Image
          src="/assets/images/homeImage/heroImg.png"
          alt="Woman with golden retriever and Oscar & Henry supplement jars"
          fill
          priority
          className="scale-down object-cover object-center"
        />

        {/* Left-side gradient overlay so text stays readable */}
        {/* <div className="absolute inset-0 bg-gradient-to-r from-bg-primary/95 via-bg-primary/75 to-transparent" /> */}

        {/* Content — left-aligned, vertically centred */}
        <div className="relative mx-auto flex min-h-[85vh] max-w-7xl items-center px-6 py-16 sm:px-10 lg:px-16">
          <div className="max-w-2xl">
            {/* Eyebrow */}
            <p className="mb-4 flex items-center gap-2 text-[11px] font-semibold tracking-[0.18em] text-black/80 uppercase">
              <span className="inline-block h-px w-6 bg-primary" />
              Oscar &amp; Henry · Canine Wellness
            </p>

            {/* Headline */}
            <h1 className="font-serif text-[2.6rem] leading-[1.1] font-bold tracking-tight text-primary sm:text-[3rem]">
              Complete daily support
              <br />
              for your dog —
              <br />
              <span className="text-secondary">without the hassle</span>
            </h1>

            {/* Body */}
            <p className="mt-5 text-[14px] leading-[1.7] text-black/80">
              That&apos;s the weight of it. And that&apos;s why we built Oscar &amp; Henry — premium
              daily supplements so you can be the best version of his whole world, every single day.
            </p>

            {/* CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-6">
              <Link
                href="/sign-up/"
                id="hero-cta-primary"
                className="flex items-center gap-2 rounded-full bg-secondary px-6 py-3 text-[14px] font-semibold tracking-[0.15em] text-white uppercase transition-all hover:bg-primary hover:shadow-lg"
              >
                Discover our supplements
                <span className="flex size-12 items-center justify-center rounded-full bg-white text-lg text-secondary">
                  →
                </span>
              </Link>
              <Link
                href="/about/"
                id="hero-cta-secondary"
                className="text-[14px] font-bold tracking-[0.15em] text-white uppercase transition-colors hover:text-white/80"
              >
                Learn our story
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
