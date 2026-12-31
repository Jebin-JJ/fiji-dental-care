"use client";

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  MapPin, Phone, Mail, Clock, GraduationCap, ShieldCheck, User, Heart,
  ClipboardList, Wallet, Armchair, MapPinned, CalendarCheck2, Navigation,
  type LucideIcon,
} from 'lucide-react';
import {
  ToothIcon, ImplantIcon, CrownIcon, SparkleToothIcon, RootCanalIcon, HappyToothIcon,
} from '@/components/home/dental-icons';
import { JsonLd } from '@/components/shared/json-ld';
import { Hero } from '@/components/home/hero';
import { TestimonialsGrid } from '@/components/home/testimonials-grid';
import { BeforeAfterSlider } from '@/components/shared/before-after-slider';
import { useCmsContent } from '@/hooks/use-cms-content';
import { homeFallback, doctorFallback, withFallback } from '@/lib/home-content';

/* ── Shared class recipes: espresso grounds, ivory text, champagne-gold highlights ── */
const container = 'mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12';
const sectionY = 'py-20 sm:py-28 lg:py-32';
const h2 = 'display-tight font-serif font-medium text-ivory text-[2.25rem] sm:text-[2.75rem] lg:text-[3.4rem]';
const body = 'text-base leading-[1.8] text-parchment';
const btnGold =
  'inline-flex items-center justify-center gap-2.5 rounded-full bg-champagne px-8 py-4 text-[0.95rem] font-semibold tracking-wide text-deep shadow-[0_10px_30px_-12px_rgba(216,184,117,0.55)] transition-colors duration-300 hover:bg-[#E8C77E]';
const btnOutline =
  'inline-flex items-center justify-center gap-2.5 rounded-full border border-champagne/50 px-7 py-4 text-[0.95rem] font-medium text-ivory transition-colors duration-300 hover:border-champagne hover:bg-champagne/10';
const iconRing =
  'flex shrink-0 items-center justify-center rounded-full border border-champagne/40 bg-mocha text-champagne';

type IconComponent = LucideIcon | ((props: React.SVGProps<SVGSVGElement> & { strokeWidth?: number }) => React.ReactElement);

type Treatment = {
  icon: IconComponent;
  title: string;
  desc: string;
  image: string;
  slug: string;
  /** Dr. Ajila's own specialties get the wide cards. */
  specialty?: boolean;
  span: string;
  /** Optional crop focus for the photo. */
  position?: string;
  /** Colour grade that pulls clinical photos into the espresso palette. */
  tone?: string;
};

// Two rows of four columns; the two specialties sit on a diagonal.
const treatments: Treatment[] = [
  {
    icon: ImplantIcon,
    title: 'Dental Implants',
    desc: 'Permanent, natural-looking tooth replacement, planned and placed by a specialist implantologist.',
    image: '/images/IMPLANT 4.png',
    slug: 'dental-implants',
    specialty: true,
    span: 'md:col-span-2',
  },
  {
    icon: SparkleToothIcon,
    title: 'Cosmetic Dentistry',
    desc: 'Veneers, whitening and smile design tailored to your face.',
    // finished smile makeover; card copy has espresso space below so the smile clears the text
    image: '/images/cards/cosmetic-smile.jpg',
    slug: 'cosmetic-dentistry',
    span: '',
  },
  {
    icon: RootCanalIcon,
    title: 'Root Canal Treatment',
    desc: 'Precise, comfortable endodontics that saves your natural tooth.',
    image: '/images/broken tooth management after.jpg.jpeg', // natural front teeth saved and restored
    slug: 'root-canal',
    span: '',
    position: 'object-[50%_50%]',
  },
  {
    icon: ToothIcon,
    title: 'General Dentistry',
    desc: 'Check-ups, cleanings and fillings for the whole family.',
    image: '/images/IMG-20260718-WA0021.jpg.jpeg', // the clinic's treatment chair — where check-ups happen
    slug: 'general-dentistry',
    span: '',
  },
  {
    icon: HappyToothIcon,
    title: 'Paediatric Dentistry',
    desc: 'Gentle visits that build healthy habits early.',
    // a young patient's smile; same card treatment as above
    image: '/images/cards/paediatric-smile.jpg',
    slug: 'paediatric-dentistry',
    span: '',
  },
  {
    icon: CrownIcon,
    title: 'Prosthodontics',
    desc: 'Crowns, bridges, dentures and full-mouth rehabilitation, crafted to fit and to last.',
    image: '/images/IMPLANT 3.png',
    slug: 'prosthodontics',
    specialty: true,
    span: 'md:col-span-2',
  },
];

const whyChooseUsPoints: { icon: IconComponent; text: string }[] = [
  { icon: GraduationCap, text: 'Specialist Prosthodontist & Implantologist on-site' },
  { icon: ShieldCheck, text: 'Modern equipment and strict sterilization standards' },
  { icon: ClipboardList, text: 'Personalized treatment plans for every patient' },
  { icon: Wallet, text: 'Transparent pricing with flexible membership & payment plans' },
  { icon: Armchair, text: 'Comfortable, anxiety-free environment' },
  { icon: MapPinned, text: 'Conveniently located in Hosur' },
];

const MAPS_URL =
  "https://www.google.com/maps/place/12%C2%B043'24.1%22N+77%C2%B049'48.9%22E/@12.723353,77.83024,17z/data=!3m1!4b1!4m4!3m3!8m2!3d12.723353!4d77.83024!18m1!1e1?entry=ttu&g_ep=EgoyMDI2MDcxNS4wIKXMDSoASAFQAw%3D%3D";

export default function Home() {
  const content = withFallback(useCmsContent('home', homeFallback), homeFallback);
  const doctor = withFallback(useCmsContent('meet-the-doctor', doctorFallback), doctorFallback);

  const localBusinessSchema = {
    name: 'Fiji Dental Care',
    description:
      'Fiji Dental Care is a premium dental clinic in Hosur specializing in dental implants, crowns & bridges, dentures, and smile makeovers led by MDS specialist Dr. Ajila Theresita.',
    url: 'https://fijidentalcare.in',
    telephone: '+91 94421 57174',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'M579, Vruksha Plaza, Shop no. 4, Rayakotta Housing Board, Phase 10',
      addressLocality: 'Hosur',
      addressRegion: 'Tamil Nadu',
      postalCode: '635109',
      addressCountry: 'IN',
    },
  };

  return (
    <>
      <JsonLd type="LocalBusiness" data={localBusinessSchema} />

      <article className="lux-page relative overflow-hidden bg-espresso font-sans text-ivory">
        {/* 1 ─ Hero */}
        <Hero content={content} />

        {/* 3. Welcome / Introduction Section (Redesigned Editorial Experience) */}
        <section className="py-16 sm:py-24 md:py-32 max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-16 border-b border-border/40 relative">
          <div className="space-y-12 sm:space-y-20">
            
            {/* Top Row: Intro Text & Curved Facility Mask */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 lg:gap-16 items-center">
              
              {/* Left Column: Welcome Intro */}
              <div className="lg:col-span-5 space-y-4 sm:space-y-6 text-left">
                <div className="space-y-3 sm:space-y-4">
                  <span className="text-[10px] font-bold tracking-widest text-accent uppercase bg-accent/15 px-3.5 py-1.5 rounded-full border border-accent/20 inline-block font-sans">
                    Introduction
                  </span>
                  <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-foreground font-serif leading-tight">
                    Welcome to <br />Fiji Dental Care
                  </h2>
                  <div className="flex items-center gap-2 text-accent/60">
                    <span className="w-1.5 h-1.5 rounded-full bg-accent/60" />
                    <svg className="w-4 h-4 text-accent/60" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <path d="M12 2C8.5 2 6 3 6 6.5C6 9 8 11.5 8 13.5C8 15.5 6.5 18 6.5 20.5C6.5 21.5 7.5 22 8.5 22C10.5 22 11 20 12 20C13 20 13.5 22 15.5 22C16.5 22 17.5 21.5 17.5 20.5C17.5 18 16 15.5 16 13.5C16 11.5 18 9 18 6.5C18 3 15.5 2 12 2Z" />
                    </svg>
                    <span className="w-1.5 h-1.5 rounded-full bg-accent/60" />
                  </div>
                </div>

                <p className="text-xs sm:text-sm md:text-base text-muted-foreground leading-relaxed font-sans">
                  At Fiji Dental Care, we believe a healthy, confident smile shouldn't require compromise — not on quality, not on comfort, and not on trust. Located in Hosur, our clinic was built around a simple idea: that specialist-level dental expertise and genuine, patient-first care can exist in the same place.
                </p>

                {/* Inline Plaque Row */}
                <div className="flex items-center gap-3 pt-2">
                  <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-accent/25 bg-accent/5 flex items-center justify-center text-accent shrink-0">
                    <svg className="w-4 h-4 sm:w-5 sm:h-5 text-accent" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <path d="M12 2C8.5 2 6 3 6 6.5C6 9 8 11.5 8 13.5C8 15.5 6.5 18 6.5 20.5C6.5 21.5 7.5 22 8.5 22C10.5 22 11 20 12 20C13 20 13.5 22 15.5 22C16.5 22 17.5 21.5 17.5 20.5C17.5 18 16 15.5 16 13.5C16 11.5 18 9 18 6.5C18 3 15.5 2 12 2Z" />
                    </svg>
                  </div>
                  <div className="text-[10px] sm:text-[11px] font-bold text-foreground font-serif leading-tight text-left">
                    Specialist Dental Care, <br />
                    <span className="text-accent">Rooted in Hosur</span>
                  </div>
                </div>
              </div>

              {/* Right Column: Curved Lounge Visual */}
              <div className="lg:col-span-7 relative h-[280px] sm:h-[380px] md:h-[450px] rounded-3xl sm:rounded-[38px] overflow-hidden shadow-2xl border border-border/40">
                {/* SVG Curve Overlay Mask (Left to Right Curve on desktop) */}
                <svg viewBox="0 0 100 200" preserveAspectRatio="none" className="hidden lg:block absolute top-0 left-0 h-full w-28 text-[#3A2519] fill-current z-10 pointer-events-none">
                  <path d="M100 0 C 40 50, 40 150, 100 200 L 0 200 L 0 0 Z" />
                </svg>
                {/* SVG Gold Border Overlay */}
                <svg viewBox="0 0 100 200" preserveAspectRatio="none" className="hidden lg:block absolute top-0 left-[-2px] h-full w-28 text-accent/40 fill-none z-10 pointer-events-none">
                  <path d="M100 0 C 40 50, 40 150, 100 200" stroke="currentColor" strokeWidth="2.5" />
                </svg>

                <Image 
                  src="/images/IMG-20260718-WA0017.jpg.jpeg" 
                  alt="Fiji Dental Care interior lounge reception desk" 
                  fill
                  className="object-cover"
                  sizes="(max-width: 1023px) 100vw, 700px"
                />

                {/* Floating Plaque Card */}
                <div className="absolute bottom-3 right-3 sm:bottom-8 sm:right-8 p-3 sm:p-5 rounded-2xl border border-[#E0B96F]/25 bg-[#2B1A12]/95 shadow-2xl max-w-[180px] sm:max-w-[220px] backdrop-blur-md z-20 flex gap-2.5 sm:gap-3 items-center">
                  <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-accent/25 flex items-center justify-center text-accent shrink-0 border border-accent/20">
                    <svg className="w-4 h-4 sm:w-5 sm:h-5" viewBox="0 0 48 48" fill="none">
                      <path d="M16 8C13 8 10 9 10 13C10 16 13 19 13 22" stroke="currentColor" strokeWidth="3" strokeLinecap="round"/>
                      <path d="M32 8C35 8 38 9 38 13C38 16 35 19 35 22" stroke="currentColor" strokeWidth="3" strokeLinecap="round"/>
                      <path d="M29.5 28C27.5 26 24.5 26 22.5 28C20.5 30 20.5 33 22.5 35L29.5 42L36.5 35C38.5 33 38.5 30 36.5 28C34.5 26 31.5 26 29.5 28Z" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                  <div>
                    <span className="text-[9px] sm:text-[10px] font-bold text-accent tracking-widest uppercase block">Fiji Dental Care</span>
                    <p className="text-[10px] sm:text-[11px] text-[#FFF8ED] leading-tight font-sans font-semibold mt-0.5">Specialist Dental Care, Hosur</p>
                  </div>
                </div>
              </div>

            </div>

            {/* Middle Row: Editorial Paragraph Connecting Layout */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch pt-4 sm:pt-8">
              
              {/* Left Paragraphs */}
              <div className="lg:col-span-5 flex flex-col justify-between text-left text-xs sm:text-sm md:text-base text-muted-foreground leading-relaxed font-sans space-y-6">
                <div className="border-b border-accent/15 pb-6">
                  <p>
                    Too often, patients feel they have to choose between a "friendly neighborhood dentist" and a "specialist clinic." At Fiji Dental Care, you get both. Our practice is led by a qualified Prosthodontist and Implantologist, which means the same level of precision you'd expect from a specialist center in a major city is available right here in Hosur — without the need to travel to Chennai or Bangalore for advanced procedures like dental implants, crowns, bridges, or full-mouth rehabilitation.
                  </p>
                </div>
                <div>
                  <p>
                    We've designed every part of the patient journey with care. From the moment you walk in, our reception and clinical teams are focused on making you feel informed and at ease — not rushed, not talked over, and never left guessing about your treatment or its cost.
                  </p>
                </div>
              </div>

              {/* Center Emblem Column */}
              <div className="lg:col-span-2 flex flex-col items-center justify-center text-center relative py-6 lg:py-0">
                <div className="relative w-28 h-28 sm:w-32 sm:h-32 lg:w-36 lg:h-36 rounded-full border border-accent/20 flex items-center justify-center bg-[#3A2519] dark:bg-[#2B1A12] shadow-xl z-20">
                  <div className="w-22 h-22 sm:w-26 sm:h-26 rounded-full border border-accent/25 flex items-center justify-center bg-[#4A3021]/40 shadow-inner">
                    <svg className="w-9 h-9 sm:w-12 sm:h-12 text-accent" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M16 8C13 8 10 9 10 13C10 16 13 19 13 22C13 25 10 29 10 32C10 34 11 35 13 35C16 35 17 32 19 32C20 32 20.5 33 21 34" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/>
                      <path d="M32 8C35 8 38 9 38 13C38 16 35 19 35 22C35 23.5 35.5 25 36 26" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/>
                      <path d="M29.5 28C27.5 26 24.5 26 22.5 28C20.5 30 20.5 33 22.5 35L29.5 42L36.5 35C38.5 33 38.5 30 36.5 28C34.5 26 31.5 26 29.5 28Z" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                      <path d="M22.5 8C25 8 26.5 9.5 28 8C29.5 6.5 31 8 32 8" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/>
                    </svg>
                  </div>
                </div>

                <div className="pt-4 text-xs sm:text-[13px] text-foreground font-serif italic leading-relaxed max-w-[220px] text-center mx-auto">
                  “At the heart of it, Fiji Dental Care exists to make excellent dentistry accessible, understandable, and comfortable — for every member of your family.”
                </div>
              </div>

              {/* Right Paragraphs */}
              <div className="lg:col-span-5 flex flex-col justify-between text-left text-xs sm:text-sm md:text-base text-muted-foreground leading-relaxed font-sans space-y-6">
                <div className="border-b border-accent/15 pb-6">
                  <p>
                    Every treatment plan begins with a thorough consultation, a clear explanation of your options, and transparent pricing before any procedure begins.
                  </p>
                </div>
                <div className="border-b border-accent/15 pb-6">
                  <p>
                    Our clinic is equipped with modern dental technology and follows strict sterilization and infection-control protocols, so you can be confident that hygiene and safety are never an afterthought.
                  </p>
                </div>
                <div>
                  <p>
                    We also offer flexible membership plans and payment options for individuals, families, and seniors, making preventive care and long-term treatment easier to plan for.
                  </p>
                </div>
              </div>

            </div>

            {/* Bottom Row: Three Redesigned Highlights Horizontal Footer Panel */}
            <div className="pt-4 sm:pt-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6 lg:gap-8 items-stretch">
                
                {/* Highlight 1 */}
                <div className="p-5 sm:p-7 rounded-3xl border border-border/80 bg-[#4A3021] dark:bg-[#2B1A12]/35 flex gap-3.5 sm:gap-4 items-start shadow-sm hover:border-accent/30 transition-all duration-300">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-2xl bg-[#2B1A12] text-[#FFF8ED] border-2 border-accent flex items-center justify-center shrink-0">
                    <ShieldCheck className="w-5 h-5 sm:w-5.5 sm:h-5.5 text-accent" />
                  </div>
                  <div className="space-y-1 text-left">
                    <h4 className="font-extrabold text-foreground font-serif text-sm">Specialist Expertise</h4>
                    <p className="text-xs text-muted-foreground leading-relaxed">Prosthodontist & Implantologist led care you can trust.</p>
                  </div>
                </div>

                {/* Highlight 2 */}
                <div className="p-5 sm:p-7 rounded-3xl border border-border/80 bg-[#4A3021] dark:bg-[#2B1A12]/35 flex gap-3.5 sm:gap-4 items-start shadow-sm hover:border-accent/30 transition-all duration-300">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-2xl bg-[#2B1A12] text-[#FFF8ED] border-2 border-accent flex items-center justify-center shrink-0">
                    <User className="w-5 h-5 sm:w-5.5 sm:h-5.5 text-accent" />
                  </div>
                  <div className="space-y-1 text-left">
                    <h4 className="font-extrabold text-foreground font-serif text-sm">Patient-First Approach</h4>
                    <p className="text-xs text-muted-foreground leading-relaxed">Your comfort, clarity & confidence are our priority.</p>
                  </div>
                </div>

                {/* Highlight 3 */}
                <div className="p-5 sm:p-7 rounded-3xl border border-border/80 bg-[#4A3021] dark:bg-[#2B1A12]/35 flex gap-3.5 sm:gap-4 items-start shadow-sm hover:border-accent/30 transition-all duration-300 sm:col-span-2 md:col-span-1">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-2xl bg-[#2B1A12] text-[#FFF8ED] border-2 border-accent flex items-center justify-center shrink-0">
                    <Heart className="w-5 h-5 sm:w-5.5 sm:h-5.5 text-accent" />
                  </div>
                  <div className="space-y-1 text-left">
                    <h4 className="font-extrabold text-foreground font-serif text-sm">Care for Every Smile</h4>
                    <p className="text-xs text-muted-foreground leading-relaxed">For every age, every need, every stage of life.</p>
                  </div>
                </div>

              </div>
            </div>

          </div>
        </section>

        {/* 3 ─ Treatments */}
        <section className={`${sectionY} border-t border-champagne/15 bg-deep`}>
          <div className={container}>
            <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
              <h2 className={`${h2} lg:col-span-7`}>{content.servicesHeading}</h2>
              <div className="lg:col-span-4 lg:col-start-9">
                <p className={body}>{content.servicesDescription}</p>
                <Link
                  href={content.servicesCtaUrl}
                  className="mt-5 inline-block border-b border-champagne pb-1 text-[0.95rem] font-medium text-champagne transition-colors hover:text-ivory"
                >
                  {content.servicesCtaText}
                </Link>
              </div>
            </div>

            <ul className="mt-14 grid grid-cols-1 gap-4 sm:mt-16 md:grid-cols-2 lg:grid-cols-4 lg:gap-5">
              {treatments.map((t) => (
                <li key={t.slug} className={t.span}>
                  <Link
                    href={`/services/${t.slug}`}
                    className="group relative block h-[24rem] overflow-hidden rounded-[6px] border border-champagne/15 bg-mocha transition-colors duration-500 hover:border-champagne/50 sm:h-[28rem] lg:h-[30rem]"
                  >
                    <Image
                      src={t.image}
                      alt=""
                      fill
                      sizes={t.specialty ? '(max-width: 768px) 100vw, 50vw' : '(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw'}
                      style={{ filter: t.tone ?? 'sepia(0.2) saturate(0.88)' }}
                      className={`object-cover ${t.position ?? ''} scale-[1.06] transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.1]`}
                    />
                    <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-deep via-deep/60 to-deep/0" />
                    <span className={`${iconRing} absolute left-6 top-6 h-12 w-12 bg-deep/70 backdrop-blur-sm sm:left-7 sm:top-7`}>
                      <t.icon aria-hidden className="h-6 w-6" strokeWidth={1.4} />
                    </span>
                    <div className="absolute inset-x-0 bottom-0 p-6 sm:p-7">
                      {t.specialty && (
                        <p className="mb-3 text-[0.8rem] font-medium text-champagne">Dr. Ajila&rsquo;s specialty</p>
                      )}
                      <h3
                        className={`font-serif font-medium leading-tight text-ivory ${
                          t.specialty ? 'text-[1.9rem] sm:text-[2.2rem]' : 'text-[1.6rem]'
                        }`}
                      >
                        {t.title}
                      </h3>
                      <p className={`mt-2 text-[0.92rem] leading-relaxed text-parchment ${t.specialty ? 'max-w-[26rem]' : ''}`}>
                        {t.desc}
                      </p>
                      <span aria-hidden className="rule-grow mt-5" />
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 4 ─ Meet the doctor — light specialist profile */}
        <section
          aria-labelledby="meet-doctor-heading"
          className="on-ivory border-t border-[#D6AD63]/30 bg-[#FFF8ED] py-20 sm:py-24 lg:py-28"
        >
          <div className={`${container} grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-16`}>
            {/* Portrait: frame follows the photo's own near-square proportions so the
                clinic sign and coat badge are never cut mid-word */}
            <div className="mx-auto w-full max-w-[34rem] lg:col-span-6 lg:mx-0 lg:max-w-none">
              <div className="relative pb-4 pr-4 sm:pb-5 sm:pr-5">
                <div
                  aria-hidden
                  className="absolute bottom-0 right-0 left-4 top-4 rounded-[28px] border border-[#D6AD63] sm:left-5 sm:top-5"
                />
                <div className="relative aspect-[16/15] overflow-hidden rounded-[28px] bg-[#F3E4CC] shadow-[0_30px_60px_-28px_rgba(43,26,18,0.45)] ring-1 ring-[#D6AD63]/60">
                  <Image
                    src={doctor.profileImage}
                    alt={`Portrait of ${doctor.doctorName}`}
                    fill
                    sizes="(max-width: 640px) calc(100vw - 2.5rem), (max-width: 1024px) 34rem, 46vw"
                    className="object-cover"
                    style={{ objectPosition: '50% 30%' }}
                  />
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <p className="flex items-center gap-3 text-[0.8rem] font-semibold uppercase tracking-[0.18em] text-[#765638]">
                <span aria-hidden className="h-px w-10 bg-[#D6AD63]" />
                Meet our specialist
              </p>
              <h2
                id="meet-doctor-heading"
                className="display-tight mt-5 font-serif text-[2.4rem] font-medium text-[#2B1A12] sm:text-[3rem] lg:text-[3.4rem]"
              >
                Meet {doctor.doctorName}
              </h2>
              <p className="mt-4 text-base font-semibold text-[#765638] sm:text-[1.05rem]">{doctor.qualifications}</p>
              <p className="mt-7 max-w-[38rem] text-base leading-[1.85] text-[#3A2519] sm:text-[1.05rem]">{doctor.bio}</p>

              <blockquote className="mt-9 max-w-[36rem] border-l-[3px] border-[#D6AD63] py-1 pl-6 sm:pl-7">
                <p className="font-serif text-[1.35rem] italic leading-[1.55] text-[#3A2519] sm:text-[1.5rem]">
                  &ldquo;{content.doctorQuote}&rdquo;
                </p>
              </blockquote>

              <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <Link
                  href={content.doctorCtaUrl}
                  className="inline-flex min-h-[3.25rem] items-center justify-center gap-2.5 rounded-full bg-[#D6AD63] px-7 py-3.5 text-[0.95rem] font-semibold text-[#2B1A12] shadow-[0_12px_28px_-14px_rgba(118,86,56,0.7)] transition-colors duration-300 hover:bg-[#E8C77E] focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[#765638]"
                >
                  <CalendarCheck2 aria-hidden className="h-5 w-5" strokeWidth={1.75} />
                  {content.doctorCtaText}
                </Link>
                <Link
                  href="/meet-the-doctor"
                  className="inline-flex min-h-[3.25rem] items-center justify-center rounded-full border border-[#D6AD63] bg-transparent px-7 py-3.5 text-[0.95rem] font-semibold text-[#2B1A12] transition-colors duration-300 hover:border-[#765638] hover:bg-[#F2D99B]/45 focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[#765638]"
                >
                  Read Full Profile
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* 5 ─ Why choose us */}
        <section className={`${sectionY} border-t border-champagne/15 bg-deep`}>
          <div className={`${container} grid grid-cols-1 gap-12 lg:grid-cols-12`}>
            <div className="lg:col-span-4">
              <h2 className={`${h2} lg:sticky lg:top-36`}>{content.whyChooseUsHeading}</h2>
            </div>
            <ul className="grid grid-cols-1 gap-x-10 sm:grid-cols-2 lg:col-span-7 lg:col-start-6">
              {whyChooseUsPoints.map(({ icon: Icon, text }) => (
                <li key={text} className="flex items-start gap-4 border-t border-champagne/20 py-6">
                  <span className={`${iconRing} h-11 w-11`}>
                    <Icon aria-hidden className="h-5 w-5" strokeWidth={1.5} />
                  </span>
                  <span className="pt-2 text-[1.05rem] leading-relaxed text-ivory">{text}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 6 ─ Smile gallery */}
        <section className={`${sectionY} border-t border-champagne/15 tone-light bg-espresso`}>
          <div className={`${container} grid grid-cols-1 items-center gap-12 lg:grid-cols-12`}>
            <div className="lg:col-span-6">
              <BeforeAfterSlider
                beforeImage="/images/gallery/smile-makeover-before.jpg"
                afterImage="/images/gallery/smile-makeover-after.jpg"
                aspectRatio={4 / 5}
                beforeLabel="Before"
                afterLabel="After"
                className="border border-champagne/25"
              />
              <p className="mt-4 text-sm text-parchment">Smile makeover. Drag the handle, or use the arrow keys, to compare.</p>
            </div>
            <div className="lg:col-span-5 lg:col-start-8">
              <h2 className={h2}>{content.galleryHeading}</h2>
              <p className={`mt-6 ${body}`}>{content.galleryDescription}</p>
              <Link href={content.galleryCtaUrl} className={`${btnGold} mt-9`}>
                {content.galleryCtaText}
              </Link>
            </div>
          </div>
        </section>

        {/* 7 ─ Membership */}
        <section className={`${sectionY} border-t border-champagne/15 bg-deep`}>
          <div className={`${container} grid grid-cols-1 items-center gap-12 lg:grid-cols-12`}>
            <div className="lg:col-span-6">
              <h2 className={h2}>{content.membershipHeading}</h2>
              <p className={`mt-6 max-w-[34rem] ${body}`}>{content.membershipDescription}</p>
              <Link href={content.membershipCtaUrl} className={`${btnGold} mt-9`}>
                <Wallet aria-hidden className="h-4 w-4" />
                {content.membershipCtaText}
              </Link>
            </div>
            <div className="lg:col-span-5 lg:col-start-8">
              <div className="relative aspect-[4/3] overflow-hidden rounded-[6px] border border-champagne/25">
                <Image
                  src="/images/IMG-20260718-WA0024.jpg.jpeg"
                  alt="The reception desk at Fiji Dental Care"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* 8 ─ Testimonials */}
        <TestimonialsGrid />

        {/* 9 ─ Contact */}
        <section className={`${sectionY} border-t border-champagne/15 bg-deep`}>
          <div className={`${container} grid grid-cols-1 gap-12 lg:grid-cols-12`}>
            <div className="lg:col-span-5">
              <h2 className={h2}>{content.contactHeading}</h2>
              <p className={`mt-6 max-w-[32rem] ${body}`}>{content.contactDescription}</p>

              <dl className="mt-10 space-y-6 border-t border-champagne/20 pt-8 text-[0.95rem]">
                <div className="flex gap-4">
                  <span className={`${iconRing} h-10 w-10`}><MapPin aria-hidden className="h-4 w-4" /></span>
                  <div>
                    <dt className="text-sm font-medium text-champagne">Address</dt>
                    <dd className="mt-0.5 leading-relaxed text-ivory">
                      M579, Vruksha Plaza, Shop no. 4, Rayakotta Housing Board, Phase 10, Hosur 635109
                    </dd>
                  </div>
                </div>
                <div className="flex gap-4">
                  <span className={`${iconRing} h-10 w-10`}><Phone aria-hidden className="h-4 w-4" /></span>
                  <div>
                    <dt className="text-sm font-medium text-champagne">Phone</dt>
                    <dd className="mt-0.5">
                      <a href="tel:+919442157174" className="text-ivory underline-offset-4 hover:text-champagne hover:underline">
                        +91 94421 57174
                      </a>
                    </dd>
                  </div>
                </div>
                <div className="flex gap-4">
                  <span className={`${iconRing} h-10 w-10`}><Mail aria-hidden className="h-4 w-4" /></span>
                  <div>
                    <dt className="text-sm font-medium text-champagne">Email</dt>
                    <dd className="mt-0.5">
                      <a
                        href="mailto:drajila@fijidentalcare.com"
                        className="break-all text-ivory underline-offset-4 hover:text-champagne hover:underline"
                      >
                        drajila@fijidentalcare.com
                      </a>
                    </dd>
                  </div>
                </div>
                <div className="flex gap-4">
                  <span className={`${iconRing} h-10 w-10`}><Clock aria-hidden className="h-4 w-4" /></span>
                  <div>
                    <dt className="text-sm font-medium text-champagne">Clinic hours</dt>
                    <dd className="mt-0.5 leading-relaxed text-ivory">
                      Mon, Wed–Sun: 11:00 am – 8:00 pm
                      <br />
                      Tue: 4:00 pm – 8:00 pm
                      <span className="mt-1 block text-sm text-parchment">Open all seven days</span>
                    </dd>
                  </div>
                </div>
              </dl>

              <div className="mt-10 flex flex-col gap-3 sm:flex-row">
                <Link href={content.contactCtaUrl} className={btnGold}>
                  <CalendarCheck2 aria-hidden className="h-4 w-4" />
                  {content.contactCtaText}
                </Link>
                <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className={btnOutline}>
                  <Navigation aria-hidden className="h-4 w-4 text-champagne" />
                  Get directions
                </a>
              </div>
            </div>

            <div className="relative min-h-[340px] overflow-hidden rounded-[6px] border border-champagne/30 lg:col-span-7 lg:min-h-0">
              <iframe
                title="Fiji Dental Care on Google Maps"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3890.3533835492196!2d77.82805131536854!3d12.723352991024355!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTLCsDQzJzI0LjEiTiA3N8KwNDknNDguOSJF!5e0!3m2!1sen!2sin!4v1689623812891!5m2!1sen!2sin"
                className="absolute inset-0 h-full w-full border-0 [filter:sepia(0.35)_saturate(0.8)_brightness(0.92)]"
                allowFullScreen
                loading="lazy"
              />
            </div>
          </div>
        </section>

        {/* 10 ─ Final call to action */}
        <section className="relative overflow-hidden border-t border-champagne/25 bg-espresso py-24 text-center sm:py-32">
          <Image src="/images/IMPLANT 1.png" alt="" fill sizes="100vw" className="object-cover opacity-30" />
          <div aria-hidden className="absolute inset-0 bg-gradient-to-b from-espresso/85 via-espresso/65 to-deep" />
          <div className="relative mx-auto max-w-3xl px-5 sm:px-8">
            <h2 className="display-tight font-serif text-[2.4rem] font-medium text-champagne sm:text-[3.2rem] lg:text-[4rem]">
              {content.finalCtaTitle}
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-parchment sm:text-lg">
              {content.finalCtaDescription}
            </p>
            <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
              <Link href={content.finalCtaCtaUrl} className={btnGold}>
                <CalendarCheck2 aria-hidden className="h-4 w-4" />
                {content.finalCtaCtaText}
              </Link>
              <Link href="/meet-the-doctor" className={btnOutline}>
                Meet Dr. Ajila
              </Link>
            </div>
          </div>
        </section>
      </article>
    </>
  );
}
export const dynamic = 'force-static';
