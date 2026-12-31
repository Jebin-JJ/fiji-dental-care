import React from 'react';
import { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { CalendarCheck2, Check } from 'lucide-react';
import { services } from '@/lib/db';
import { JsonLd } from '@/components/shared/json-ld';
import { FaqAccordion } from '@/components/shared/faq-accordion';
import { TreatmentIcon } from '@/components/shared/treatment-icon';

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return services.map((service) => ({
    slug: service.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) return {};

  return pageMetadata({
    title: `${service.title} in Hosur`,
    description: service.overview,
    path: `/services/${service.slug}`,
  });
}

/* Shared recipes — same system as the homepage */
const container = 'mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12';
const sectionY = 'py-20 sm:py-24 lg:py-28';
const h2 = 'display-tight font-serif font-medium text-ivory text-[2.1rem] sm:text-[2.6rem] lg:text-[3rem]';
const body = 'text-base leading-[1.8] text-parchment';
const btnGold =
  'inline-flex items-center justify-center gap-2.5 rounded-full bg-champagne px-8 py-4 text-[0.95rem] font-semibold tracking-wide text-deep shadow-[0_10px_30px_-12px_rgba(216,184,117,0.55)] transition-colors duration-300 hover:bg-[#E8C77E]';

/** Small section label: a gold hairline and sentence-case champagne text. */
function Label({ children, center = false }: { children: React.ReactNode; center?: boolean }) {
  return (
    <p className={`flex items-center gap-3 text-sm font-medium text-champagne ${center ? 'justify-center' : ''}`}>
      <span aria-hidden className="h-px w-8 bg-champagne/70" />
      {children}
      {center && <span aria-hidden className="h-px w-8 bg-champagne/70" />}
    </p>
  );
}

/** Photo with an offset gold frame behind it. */
function FramedImage({
  src,
  alt,
  sizes,
  offset = 'right',
  position,
}: {
  src: string;
  alt: string;
  sizes: string;
  offset?: 'left' | 'right';
  position?: string;
}) {
  return (
    <div className="relative">
      <div
        aria-hidden
        className={`absolute top-4 h-full w-full rounded-[6px] border border-champagne/40 sm:top-5 ${
          offset === 'right' ? 'left-4 sm:left-5' : '-left-4 sm:-left-5'
        }`}
      />
      <div className="relative aspect-[4/3] overflow-hidden rounded-[6px] bg-mocha shadow-[0_30px_60px_-30px_rgba(0,0,0,0.8)]">
        {/* slight scale trims the thin borders baked into some clinical photos */}
        <Image src={src} alt={alt} fill sizes={sizes} className="scale-[1.05] object-cover" style={{ objectPosition: position }} />
      </div>
    </div>
  );
}

export default async function ServiceDetailPage({ params }: Props) {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);

  if (!service) {
    notFound();
  }

  const breadcrumbData = {
    items: [
      { name: "Home", url: "https://fijidentalcare.in" },
      { name: "Services", url: "https://fijidentalcare.in/services" },
      { name: service.title, url: `https://fijidentalcare.in/services/${service.slug}` }
    ]
  };

  const faqSchemaData = {
    faqs: service.faqs
  };

  return (
    <>
      <JsonLd type="BreadcrumbList" data={breadcrumbData} />
      <JsonLd type="FAQPage" data={faqSchemaData} />

      <article className="lux-page relative overflow-x-clip bg-espresso font-sans text-ivory">

        {/* 1. Hero */}
        <section className="relative overflow-hidden bg-[linear-gradient(135deg,#2B1A12_0%,#3A2519_55%,#2F1D14_100%)]">
          <div
            aria-hidden
            className="pointer-events-none absolute -right-40 top-0 h-[38rem] w-[38rem] rounded-full bg-[radial-gradient(circle,rgba(216,184,117,0.10),transparent_65%)]"
          />
          <div className={`${container} relative grid items-center gap-16 pb-20 pt-16 sm:pb-24 sm:pt-20 lg:grid-cols-12 lg:gap-12 lg:pb-28 lg:pt-24`}>
            <div className="lg:col-span-7">
              <div className="flex items-center gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-champagne/40 bg-mocha text-champagne">
                  <TreatmentIcon slug={service.slug} className="h-6 w-6" />
                </span>
                <span className="text-sm font-medium text-champagne">Specialist Treatment</span>
              </div>

              <h1 className="display-tight mt-8 font-serif text-[2.9rem] font-medium text-ivory sm:text-[4rem] lg:text-[4.8rem]">
                {service.title}
              </h1>

              <span aria-hidden className="mt-8 block h-px w-24 bg-champagne" />

              <p className={`${body} mt-8 max-w-xl sm:text-[1.05rem]`}>
                {service.overview}
              </p>

              <div className="mt-10">
                <Link href="/appointment" className={btnGold}>
                  <CalendarCheck2 className="h-5 w-5" strokeWidth={1.75} aria-hidden />
                  Book a Consultation
                </Link>
              </div>
            </div>

            <div className="mx-auto w-full max-w-[22rem] sm:max-w-[26rem] lg:col-span-5 lg:max-w-none">
              <div className="arch-outline">
                <div className="arch relative aspect-[4/5] overflow-hidden bg-mocha shadow-[0_40px_80px_-30px_rgba(0,0,0,0.85)]">
                  <Image
                    src={service.heroImage}
                    alt={service.title}
                    fill
                    style={{ objectPosition: service.heroImagePosition }}
                    sizes="(max-width: 1024px) 26rem, 40vw"
                    className="object-cover"
                    priority
                  />
                  <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-[#2B1A12]/40 via-transparent to-transparent" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. Overview */}
        <section className={`${sectionY} border-y border-champagne/15 tone-light bg-espresso`}>
          <div className="mx-auto max-w-4xl px-5 text-center sm:px-8">
            <Label center>Overview</Label>
            <blockquote className="mt-10 font-serif text-[1.5rem] italic leading-[1.5] text-ivory sm:text-[1.9rem] lg:text-[2.15rem]">
              <span aria-hidden className="mr-1 font-serif text-champagne">&ldquo;</span>
              {service.overview}
              <span aria-hidden className="ml-1 font-serif text-champagne">&rdquo;</span>
            </blockquote>
          </div>
        </section>

        {/* 3. Procedural & clinical details */}
        <section className={sectionY}>
          <div className={`${container} grid items-center gap-16 lg:grid-cols-12 lg:gap-20`}>
            <div className="lg:col-span-6 lg:pr-4">
              <FramedImage
                src={service.bodyImage}
                alt="Procedure detail"
                sizes="(max-width: 1024px) 100vw, 45vw"
                offset="right"
              />
            </div>
            <div className="lg:col-span-6">
              <Label>Body Content</Label>
              <h2 className={`${h2} mt-6`}>Procedural &amp; Clinical Details</h2>
              <p className={`${body} mt-8 max-w-xl`}>{service.bodyCopy}</p>
            </div>
          </div>
        </section>

        {/* 4. What we offer */}
        <section className={`${sectionY} border-y border-champagne/15 tone-light bg-espresso`}>
          <div className={`${container} grid gap-12 lg:grid-cols-12 lg:gap-20`}>
            <div className="lg:col-span-5">
              <div className="lg:sticky lg:top-36">
                <Label>What We Offer</Label>
                <h2 className={`${h2} mt-6`}>Specific Inclusions</h2>
              </div>
            </div>
            <ul className="border-t border-champagne/20 lg:col-span-7">
              {service.whatWeOffer.map((offer) => (
                <li key={offer} className="flex items-start gap-5 border-b border-champagne/20 py-6">
                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-champagne/40 bg-mocha text-champagne">
                    <Check className="h-4 w-4" strokeWidth={1.75} aria-hidden />
                  </span>
                  <span className="font-serif text-[1.2rem] leading-snug text-ivory sm:text-[1.35rem]">{offer}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 5–6. Who it's for · Why choose Fiji Dental Care */}
        <section className={sectionY}>
          <div className={`${container} grid gap-14 md:grid-cols-2 md:gap-8 lg:gap-12`}>
            <div className="flex flex-col">
              <FramedImage
                src={service.whoItsForImage}
                position={service.whoItsForImagePosition}
                alt="Treatment candidates"
                sizes="(max-width: 768px) 100vw, 50vw"
                offset="right"
              />
              <div className="mt-12">
                <h2 className="display-tight font-serif text-[1.9rem] font-medium text-ivory sm:text-[2.3rem]">Who It&apos;s For</h2>
                <span aria-hidden className="mt-5 block h-px w-12 bg-champagne" />
                <p className={`${body} mt-5 max-w-lg`}>{service.whoItsFor}</p>
              </div>
            </div>

            <div className="flex flex-col md:mt-24">
              <FramedImage
                src={service.whyChooseImage}
                position={service.whyChooseImagePosition}
                alt="Our clinical standard"
                sizes="(max-width: 768px) 100vw, 50vw"
                offset="left"
              />
              <div className="mt-12">
                <h2 className="display-tight font-serif text-[1.9rem] font-medium text-champagne sm:text-[2.3rem]">Why Choose Fiji Dental Care</h2>
                <span aria-hidden className="mt-5 block h-px w-12 bg-champagne" />
                <p className={`${body} mt-5 max-w-lg`}>{service.whyChooseUs}</p>
              </div>
            </div>
          </div>
        </section>

        {/* 7. FAQ */}
        <section className={`${sectionY} border-t border-champagne/15 tone-light bg-espresso`}>
          <div className={`${container} grid gap-12 lg:grid-cols-12 lg:gap-20`}>
            <div className="lg:col-span-4">
              <div className="lg:sticky lg:top-36">
                <Label>FAQ Accordion</Label>
                <h2 className={`${h2} mt-6`}>Frequently Asked Questions</h2>
              </div>
            </div>
            <div className="lg:col-span-8">
              <FaqAccordion faqs={service.faqs} />
            </div>
          </div>
        </section>

        {/* 8. Closing CTA */}
        <section className="relative overflow-hidden border-t border-champagne/25 bg-espresso">
          <div
            aria-hidden
            className="pointer-events-none absolute left-1/2 top-0 h-[30rem] w-[60rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(ellipse,rgba(216,184,117,0.14),transparent_65%)]"
          />
          <div className="relative mx-auto max-w-3xl px-5 py-24 text-center sm:px-8 sm:py-28">
            <h2 className="display-tight font-serif text-[2.3rem] font-medium text-champagne sm:text-[3.2rem]">
              Not Sure Which Treatment You Need?
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-parchment sm:text-lg">
              Book a consultation with Dr. Ajila Theresita, and we&apos;ll help you find the right treatment plan for your smile.
            </p>
            <div className="mt-10 flex justify-center">
              <Link href="/appointment" className={btnGold}>
                <CalendarCheck2 className="h-5 w-5" strokeWidth={1.75} aria-hidden />
                Book a Consultation
              </Link>
            </div>
          </div>
        </section>

      </article>
    </>
  );
}
export const dynamic = 'force-static';
export const dynamicParams = false;
