import Image from 'next/image';
import type { ShopifyProduct } from '@/libs/shopify';

type PhilosophySectionProps = {
  product: ShopifyProduct;
};

const TRUST_BADGES = [
  {
    id: 'certified',
    icon: (
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z" />
        <path d="M12 6v6l4 2" />
      </svg>
    ),
    text: 'EU-certified · PET2001 · NL216994',
  },
  {
    id: 'guarantee',
    icon: (
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 17l-6.2 4.3 2.4-7.4L2 9.4h7.6z" />
      </svg>
    ),
    text: '45-day money-back guarantee',
  },
  {
    id: 'dosage',
    icon: (
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect x="2" y="7" width="20" height="14" rx="2" />
        <path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" />
      </svg>
    ),
    text: '1 chew per 10 kg · daily use',
  },
  {
    id: 'trusted',
    icon: (
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
      </svg>
    ),
    text: 'Trusted by owners in BE, NL & FR',
  },
] as const;

/**
 * The O&H Philosophy section.
 * Includes a trust badge strip, philosophy copy, and featured product.
 * @param props - The featured product to display.
 * @returns The philosophy section element.
 */
export const PhilosophySection = (props: PhilosophySectionProps) => (
  <section className="w-full bg-bg-primary">
    {/* ── Trust badge strip ── */}
    <div className="mx-auto rounded-2xl border-b border-[#D4D4D4] px-6 pt-8 sm:px-10 lg:px-16">
      <div className="flex flex-col items-stretch pb-10 sm:flex-row">
        {TRUST_BADGES.map((badge) => (
          <div
            key={badge.id}
            className="flex flex-1 items-center justify-center gap-2.5 px-5 py-3.5"
          >
            <span className="shrink-0 text-black">{badge.icon}</span>
            <span className="text-[14px] font-semibold text-black">{badge.text}</span>
          </div>
        ))}
      </div>
    </div>

    {/* ── Two-column content ── */}
    <div className="mx-auto grid max-w-7xl grid-cols-2 items-center gap-12 px-6 py-20 sm:px-10 sm:py-24 lg:grid-cols-5 lg:gap-16 lg:px-16">
      {/* ── Left: copy ── */}
      <div className="col-span-3">
        {/* Eyebrow */}
        <p className="mb-4 flex items-center gap-2 text-[11px] font-semibold tracking-[0.18em] text-black uppercase">
          <span className="inline-block h-px w-5 bg-primary/30" />
          The O&amp;H philosophy
        </p>

        {/* Headline */}
        <h2 className="font-serif text-[2rem] tracking-tight uppercase">
          <span className="font-bold text-primary">A dog is a part of your life.</span>
          <br />
          <span className="font-bold text-[#A1A1A1]">
            To a dog, you are
            <br />
            his <span className="text-secondary">whole life.</span>
          </span>
        </h2>

        {/* Body — blockquote style */}
        <blockquote className="mt-8 border-l-2 border-primary/20 pl-5">
          <p className="text-[13.5px] leading-[1.8] text-primary/55">
            This truth is the reason Oscar &amp; Henry exists. Not to sell supplements — but to help
            every owner be everything their dog believes they already are. Daily, simply, and
            without compromise.
          </p>
        </blockquote>
      </div>

      {/* ── Right: product ── */}
      <div className="col-span-2 flex flex-col items-center gap-6">
        <div className="relative w-full max-w-[360px]">
          <Image
            src={props.product.imageSrc}
            alt={props.product.imageAlt}
            width={680}
            height={760}
            className="h-auto w-full object-contain drop-shadow-xl transition-transform duration-500 hover:scale-[1.03]"
            sizes="(max-width: 768px) 80vw, 340px"
          />
        </div>
      </div>
    </div>
  </section>
);
