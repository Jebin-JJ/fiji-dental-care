"use client";

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, useReducedMotion } from 'framer-motion';
import { Phone, CalendarCheck2, ReceiptText, Clock3 } from 'lucide-react';
import { ImplantIcon } from '@/components/home/dental-icons';
import { useCmsContent } from '@/hooks/use-cms-content';
import { homeFallback, withFallback, type HomeContent } from '@/lib/home-content';

const EASE = [0.22, 1, 0.36, 1] as const;
// Reduced-motion visitors get the final state immediately. The initial state stays
// identical on server and client so hydration never mismatches.
const INSTANT = { duration: 0 };

const assurances = [
  { icon: ImplantIcon, title: 'Implants, start to finish', sub: 'Placed and restored by a specialist' },
  { icon: ReceiptText, title: 'Clear pricing', sub: 'Agreed before any treatment' },
  { icon: Clock3, title: 'Open seven days', sub: 'Evenings until 8 pm' },
];

export function Hero({ content: provided }: { content?: HomeContent }) {
  // Standalone use still works: fetch CMS content only if the page didn't pass it.
  const fetched = useCmsContent('home', homeFallback);
  const content = provided ?? withFallback(fetched, homeFallback);
  const reduce = useReducedMotion();

  const words = content.heroTitle.split(/\s+/).filter(Boolean);
  // Words after the first comma are set in champagne-gold italic, as in the brand reference.
  const commaAt = words.findIndex((w) => w.endsWith(','));
  const isPhone = content.heroSecondaryCtaUrl.startsWith('tel:');

  return (
    <section className="relative overflow-hidden bg-[linear-gradient(135deg,#2B1A12_0%,#3A2519_55%,#2F1D14_100%)] text-ivory">
      {/* Faint champagne wash behind the arch — light falling on the photo */}
      <div
        aria-hidden
        className="pointer-events-none absolute right-[-10%] top-[-20%] h-[80%] w-[60%] rounded-full opacity-70"
        style={{ background: 'radial-gradient(closest-side, rgba(216,184,117,0.14), transparent)' }}
      />

      <div className="relative mx-auto grid max-w-[1320px] grid-cols-1 items-center gap-14 px-5 pb-16 pt-12 sm:px-8 sm:pt-16 lg:grid-cols-12 lg:gap-10 lg:px-12 lg:pb-24 lg:pt-20 xl:min-h-[min(calc(100svh-6rem),58rem)]">
        {/* ── Copy ── */}
        <div className="lg:col-span-7 xl:pr-6">
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={reduce ? INSTANT : { duration: 0.8, delay: 0.1 }}
            className="flex items-center gap-3 text-[0.95rem] font-medium text-champagne"
          >
            <span aria-hidden className="h-px w-8 bg-champagne" />
            {content.heroEyebrow}
          </motion.p>

          <h1
            className="display-tight mt-6 font-serif font-medium text-ivory"
            style={{ fontSize: 'clamp(2.6rem, 5.4vw, 5.1rem)' }}
          >
            <span className="sr-only">{content.heroTitle}</span>
            <span aria-hidden>
              {words.map((word, i) => (
                <React.Fragment key={i}>
                  <span className="inline-block overflow-hidden pb-[0.1em] align-top">
                    <motion.span
                      className={`inline-block ${commaAt !== -1 && i > commaAt ? 'italic text-champagne' : ''}`}
                      initial={{ y: '110%' }}
                      animate={{ y: 0 }}
                      transition={reduce ? INSTANT : { duration: 1, ease: EASE, delay: 0.25 + i * 0.07 }}
                    >
                      {word}
                    </motion.span>
                  </span>
                  {i < words.length - 1 && ' '}
                </React.Fragment>
              ))}
            </span>
          </h1>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={reduce ? INSTANT : { duration: 0.9, delay: 0.75 }}
          >
            <p className="mt-7 max-w-[36rem] text-[1.0625rem] leading-[1.75] text-parchment">
              {content.heroDescription}
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link
                href={content.heroCtaUrl}
                className="inline-flex items-center justify-center gap-2.5 rounded-full bg-champagne px-8 py-4 text-[0.95rem] font-semibold tracking-wide text-deep shadow-[0_10px_30px_-12px_rgba(216,184,117,0.6)] transition-colors duration-300 hover:bg-[#E8C77E]"
              >
                <CalendarCheck2 aria-hidden className="h-4 w-4" />
                {content.heroCtaText}
              </Link>
              <a
                href={content.heroSecondaryCtaUrl}
                className="inline-flex items-center justify-center gap-2.5 rounded-full border border-champagne/50 px-7 py-4 text-[0.95rem] font-medium text-ivory transition-colors duration-300 hover:border-champagne hover:bg-champagne/10"
              >
                {isPhone && <Phone aria-hidden className="h-4 w-4 text-champagne" />}
                {content.heroSecondaryCtaText}
              </a>
            </div>

            <dl className="mt-12 grid max-w-[42rem] grid-cols-1 gap-5 border-t border-champagne/20 pt-7 sm:grid-cols-3 sm:gap-6">
              {assurances.map(({ icon: Icon, title, sub }) => (
                <div key={title} className="flex gap-3.5 sm:flex-col sm:gap-3">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-champagne/40 bg-mocha text-champagne">
                    <Icon aria-hidden className="h-5 w-5" strokeWidth={1.5} />
                  </span>
                  <div>
                    <dt className="font-serif text-[1.05rem] font-medium text-ivory">{title}</dt>
                    <dd className="mt-1 text-sm leading-snug text-parchment">{sub}</dd>
                  </div>
                </div>
              ))}
            </dl>
          </motion.div>
        </div>

        {/* ── Arch portrait ── */}
        <div className="relative mx-auto w-full max-w-[22rem] sm:max-w-[26rem] lg:col-span-5 lg:max-w-none">
          <div className="arch-outline">
            <motion.div
              className="arch relative aspect-[4/5] overflow-hidden bg-mocha"
              initial={{ clipPath: 'inset(100% 0% 0% 0%)' }}
              animate={{ clipPath: 'inset(0% 0% 0% 0%)' }}
              transition={reduce ? INSTANT : { duration: 1.4, ease: EASE, delay: 0.15 }}
            >
              <motion.div
                className="absolute inset-0"
                initial={{ scale: 1.12 }}
                animate={{ scale: 1 }}
                transition={reduce ? INSTANT : { duration: 1.8, ease: EASE, delay: 0.15 }}
              >
                <Image
                  src={content.heroImageUrl}
                  alt={content.heroImageAlt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 26rem, 40vw"
                  className="object-cover object-[50%_30%]"
                />
              </motion.div>
            </motion.div>
          </div>

          {/* Signature plaque */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={reduce ? INSTANT : { duration: 0.9, ease: EASE, delay: 1.2 }}
            className="absolute -bottom-6 left-1/2 w-[86%] -translate-x-1/2 rounded-[6px] border border-champagne/40 bg-mocha px-5 py-4 shadow-[0_18px_40px_-14px_rgba(0,0,0,0.6)] sm:left-auto sm:right-[-1.5rem] sm:w-auto sm:translate-x-0 lg:-left-10 lg:right-auto"
          >
            <p className="font-serif text-lg font-medium leading-tight text-champagne">Dr. Ajila Theresita, MDS</p>
            <p className="mt-1 text-[0.8rem] text-parchment">Prosthodontist &amp; Implantologist</p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
