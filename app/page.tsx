"use client";

import React, { useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { JsonLd } from '@/components/shared/json-ld';
import { ShieldCheck, Heart, CheckCircle2, Star, MapPin, Phone, Mail, Clock, ArrowRight, User } from 'lucide-react';
import { motion, useScroll, useMotionValue, useSpring } from 'framer-motion';
import { TestimonialsGrid } from '@/components/home/testimonials-grid';
import { useCmsContent } from '@/hooks/use-cms-content';

const fallbackHome = {
  heroTitle: 'Advanced Prosthodontic & Implant Care in the Heart of Hosur',
  heroSubtitle: 'Your Smile, Our Specialty',
  heroDescription: 'Led by Dr. Ajila Theresita, MDS — Prosthodontist & Implantologist — Fiji Dental Care combines specialist expertise with warm, patient-first dentistry for the whole family.',
  heroCtaText: 'Book an Appointment',
  heroImageUrl: '/images/hero-bg.jpg',
  servicesHeading: 'Comprehensive Dental Care Under One Roof',
  servicesDescription: 'From routine care to advanced restorative treatments, we offer a full range of dental services for every age and need.',
  whyChooseUsHeading: 'Why Choose Fiji Dental Care'
};

const fallbackDoctor = {
  doctorName: 'Dr. Ajila Theresita',
  qualifications: 'MDS (Prosthodontics and Implantology)',
  bio: 'Dr. Ajila Theresita, MDS, is a highly trained Prosthodontist and Implantologist dedicated to restoring smiles with precision and artistry. Specializing in dental implants, full-mouth rehabilitation, crowns, bridges, and smile makeovers, Dr. Ajila combines clinical excellence with a gentle, patient-centered approach. With a strong foundation in advanced prosthodontic techniques, she is passionate about helping patients regain not just their bite, but their confidence.',
  specializations: 'Dental Implants, Full-Mouth Rehabilitation, Crowns & Bridges, Smile Makeovers & Aesthetics',
  profileImage: '/images/doctor profile.png'
};

export default function Home() {
  const content = useCmsContent('home', fallbackHome);
  const doctorContent = useCmsContent('meet-the-doctor', fallbackDoctor);
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  // Mouse Parallax coordinates for hero
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 60, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 60, damping: 20 });

  const handleMouseMove = (e: React.MouseEvent) => {
    const { clientX, clientY } = e;
    const { innerWidth, innerHeight } = window;
    const x = (clientX - innerWidth / 2) / 35;
    const y = (clientY - innerHeight / 2) / 35;
    mouseX.set(x);
    mouseY.set(y);
  };

  const localBusinessSchema = {
    name: "Fiji Dental Care",
    description: "Fiji Dental Care is a premium dental clinic in Hosur specializing in dental implants, crowns & bridges, dentures, and smile makeovers led by MDS specialist Dr. Ajila Theresita.",
    url: "https://fijidentalcare.in",
    telephone: "+91 94421 57174",
    address: {
      "@type": "PostalAddress",
      "streetAddress": "M579, Vruksha Plaza, Shop no. 4, Rayakotta Housing Board, Phase 10",
      "addressLocality": "Hosur",
      "addressRegion": "Tamil Nadu",
      "postalCode": "635109",
      "addressCountry": "IN"
    }
  };



  const homepageServices = [
    {
      title: "Dental Implants",
      desc: "Permanent, natural-looking tooth replacement solutions using advanced implant techniques.",
      image: "/images/implants after.jpg.jpeg",
      slug: "dental-implants",
      gridSpan: "lg:col-span-4"
    },
    {
      title: "Cosmetic Dentistry",
      desc: "Smile makeovers, veneers, teeth whitening, and aesthetic restorations tailored to you.",
      image: "/images/veneers after.jpg.jpeg",
      slug: "cosmetic-dentistry",
      gridSpan: "lg:col-span-4"
    },
    {
      title: "Prosthodontics",
      desc: "Crowns, bridges, dentures, and full-mouth rehabilitation by a specialist.",
      image: "/images/full mouth rehab after.jpg.jpeg",
      slug: "prosthodontics",
      gridSpan: "lg:col-span-4"
    },
    {
      title: "General Dentistry",
      desc: "Routine check-ups, cleanings, fillings, and preventive care for the whole family.",
      image: "/images/IMG-20260718-WA0017.jpg.jpeg",
      slug: "general-dentistry",
      gridSpan: "lg:col-span-4"
    },
    {
      title: "Paediatric Dentistry",
      desc: "Gentle, child-friendly dental care to build healthy habits from an early age.",
      image: "/images/IMG-20260718-WA0021.jpg.jpeg",
      slug: "paediatric-dentistry",
      gridSpan: "lg:col-span-4"
    },
    {
      title: "Root Canal Treatment",
      desc: "Pain-free, precise endodontic treatment to save and restore natural teeth.",
      image: "/images/cad designing after.jpg.jpeg",
      slug: "root-canal",
      gridSpan: "lg:col-span-4"
    }
  ];

  const whyChooseUsPoints = [
    "Specialist Prosthodontist & Implantologist on-site",
    "Modern equipment and strict sterilization standards",
    "Personalized treatment plans for every patient",
    "Transparent pricing with flexible membership & payment plans",
    "Comfortable, anxiety-free environment",
    "Conveniently located in Hosur"
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { staggerChildren: 0.15 } 
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 35 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { type: 'spring' as const, stiffness: 80, damping: 15 } 
    }
  };

  const fadeInVariants = itemVariants;

  return (
    <>
      <JsonLd type="LocalBusiness" data={localBusinessSchema} />

      {/* Top Scroll Indicator */}
      <motion.div 
        className="fixed top-0 left-0 right-0 h-[3px] bg-accent z-50 origin-left"
        style={{ scaleX: scrollYProgress }}
      />

      <article 
        ref={containerRef}
        onMouseMove={handleMouseMove}
        className="bg-[#FFF8F0] dark:bg-[#1A120B] min-h-screen font-sans text-foreground overflow-hidden relative"
      >
        
        {/* Soft Background Gradients */}
        <div className="absolute top-[2%] left-[-15%] w-[60%] aspect-square rounded-full bg-[radial-gradient(ellipse_at_center,rgba(201,166,107,0.06),transparent_60%)] pointer-events-none" />
        <div className="absolute top-[40%] right-[-20%] w-[60%] aspect-square rounded-full bg-[radial-gradient(ellipse_at_center,rgba(74,52,40,0.05),transparent_60%)] pointer-events-none" />

        {/* 2. Hero Section */}
        <section className="py-20 md:py-32 bg-[#F8F3EB]/55 dark:bg-[#2D2118]/15 border-b border-border relative overflow-hidden flex items-center min-h-[90vh]">
          {/* Background shapes & lighting */}
          <div className="absolute inset-0 bg-[radial-gradient(rgba(201,166,107,0.04)_1.5px,transparent_1.5px)] bg-[size:3.5rem_3.5rem] pointer-events-none" />
          <div className="absolute w-[300px] h-[300px] bg-accent/5 rounded-full blur-3xl top-12 left-1/3 pointer-events-none" />
          
          {/* Floating particle animations */}
          <div className="absolute top-1/4 right-[10%] w-2.5 h-2.5 rounded-full bg-accent/25 animate-float-1" />
          <div className="absolute bottom-1/4 left-[8%] w-3.5 h-3.5 rounded-full bg-accent/20 animate-float-2" />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
              
              {/* Hero Copy */}
              <div className="lg:col-span-7 space-y-8 text-left">
                <span className="text-[10px] font-bold tracking-widest text-accent uppercase bg-accent/15 px-4 py-2 rounded-full border border-accent/20 inline-block font-sans">
                  {content.heroSubtitle}
                </span>
                
                <h1 className="text-4xl md:text-7xl font-extrabold text-foreground font-serif leading-tight tracking-tight">
                  {content.heroTitle}
                </h1>
                
                <p className="text-sm md:text-lg text-muted-foreground leading-relaxed font-sans max-w-2xl">
                  {content.heroDescription}
                </p>
                
                <div className="flex flex-wrap gap-4 pt-2 font-sans">
                  <Link href="/appointment">
                    <Button variant="premium" className="bg-[#4A3428] text-[#FFF8F0] dark:bg-[#FFF8F0] dark:text-[#4A3428] border border-[#C9A66B]/30 hover:bg-[#6B4F3F] hover:text-white font-bold shadow-2xl shadow-black/10 px-10 py-7 rounded-2xl btn-magnetic transition-all duration-300 text-sm">
                      {content.heroCtaText}
                    </Button>
                  </Link>
                  <a href="tel:+919442157174">
                    <Button variant="outline" className="border-border text-foreground hover:bg-secondary/15 px-10 py-7 rounded-2xl text-sm transition-all duration-300">
                      Call Us Now: +91 94421 57174
                    </Button>
                  </a>
                </div>
              </div>

              {/* Layered Luxury Visual Stack with mouse parallax */}
              <motion.div 
                className="lg:col-span-5 flex justify-center relative"
                style={{ x: springX, y: springY }}
              >
                {/* Visual Frame */}
                <div className="w-full max-w-md aspect-[4/5] rounded-[38px] overflow-hidden relative shadow-3xl border border-accent/30 bg-[#F8F3EB] p-4">
                  <div className="absolute inset-0 w-full h-full rounded-[33px] overflow-hidden">
                    <Image 
                      src="/images/IMG-20260718-WA0012.jpg.jpeg" 
                      alt="Fiji Dental Care advanced clinical facility" 
                      fill
                      sizes="(max-w-768px) 100vw, 450px"
                      className="object-cover transition-transform duration-700 hover:scale-103"
                      priority
                    />
                  </div>

                  {/* Overlapping Glass Card */}
                  <div className="absolute bottom-8 right-[-20px] glass p-4 rounded-2xl border border-white/20 bg-white/70 dark:bg-black/60 shadow-xl max-w-[200px] space-y-2 backdrop-blur-md hidden sm:block">
                    <div className="flex gap-2 items-center text-accent">
                      <Clock className="w-4 h-4" />
                      <span className="text-[10px] font-bold uppercase tracking-wider">Clinical Hours</span>
                    </div>
                    <p className="text-[11px] font-extrabold text-foreground leading-normal font-sans">
                      Mon, Wed–Sun: 11 AM – 8 PM<br />
                      Tue: 4 PM – 8 PM
                    </p>
                  </div>
                </div>

                {/* Floating shape behind */}
                <div className="absolute -top-12 -left-12 w-32 h-32 rounded-full border border-accent/15 pointer-events-none -z-10 animate-spin-slow" />
              </motion.div>

            </div>
          </div>
        </section>

        {/* 3. Welcome / Introduction Section (Redesigned Editorial Experience) */}
        <section className="py-24 md:py-32 max-w-[1400px] mx-auto px-6 sm:px-10 lg:px-16 border-b border-border/40 relative">
          <div className="space-y-20">
            
            {/* Top Row: Intro Text & Curved Facility Mask */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
              
              {/* Left Column: Welcome Intro */}
              <div className="lg:col-span-5 space-y-6 text-left">
                <div className="space-y-4">
                  <span className="text-[10px] font-bold tracking-widest text-accent uppercase bg-accent/15 px-3.5 py-1.5 rounded-full border border-accent/20 inline-block font-sans">
                    Introduction
                  </span>
                  <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-foreground font-serif leading-tight">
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

                <p className="text-sm md:text-base text-muted-foreground leading-relaxed font-sans">
                  At Fiji Dental Care, we believe a healthy, confident smile shouldn't require compromise — not on quality, not on comfort, and not on trust. Located in Hosur, our clinic was built around a simple idea: that specialist-level dental expertise and genuine, patient-first care can exist in the same place.
                </p>

                {/* Inline Plaque Row */}
                <div className="flex items-center gap-3 pt-2">
                  <div className="w-10 h-10 rounded-full border border-accent/25 bg-accent/5 flex items-center justify-center text-accent shrink-0">
                    <svg className="w-5 h-5 text-accent" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <path d="M12 2C8.5 2 6 3 6 6.5C6 9 8 11.5 8 13.5C8 15.5 6.5 18 6.5 20.5C6.5 21.5 7.5 22 8.5 22C10.5 22 11 20 12 20C13 20 13.5 22 15.5 22C16.5 22 17.5 21.5 17.5 20.5C17.5 18 16 15.5 16 13.5C16 11.5 18 9 18 6.5C18 3 15.5 2 12 2Z" />
                    </svg>
                  </div>
                  <div className="text-[11px] font-bold text-foreground font-serif leading-tight text-left">
                    Specialist Dental Care, <br />
                    <span className="text-accent">Rooted in Hosur</span>
                  </div>
                </div>
              </div>

              {/* Right Column: Curved Lounge Visual */}
              <div className="lg:col-span-7 relative h-[450px] rounded-[38px] overflow-hidden shadow-2xl border border-border/40">
                {/* SVG Curve Overlay Mask (Left to Right Curve) */}
                <svg viewBox="0 0 100 200" preserveAspectRatio="none" className="absolute top-0 left-0 h-full w-28 text-[#FFF8F0] dark:text-[#1A120B] fill-current z-10 pointer-events-none">
                  <path d="M100 0 C 40 50, 40 150, 100 200 L 0 200 L 0 0 Z" />
                </svg>
                {/* SVG Gold Border Overlay */}
                <svg viewBox="0 0 100 200" preserveAspectRatio="none" className="absolute top-0 left-[-2px] h-full w-28 text-accent/40 fill-none z-10 pointer-events-none">
                  <path d="M100 0 C 40 50, 40 150, 100 200" stroke="currentColor" strokeWidth="2.5" />
                </svg>

                <Image 
                  src="/images/IMG-20260718-WA0017.jpg.jpeg" 
                  alt="Fiji Dental Care interior lounge lounge reception desk" 
                  fill
                  className="object-cover"
                  sizes="(max-w-1024px) 100vw, 700px"
                />

                {/* Floating Plaque Card */}
                <div className="absolute bottom-8 right-8 glass p-5 rounded-2xl border border-white/10 bg-[#2D2118]/85 shadow-2xl max-w-[220px] space-y-2 backdrop-blur-md z-20 flex gap-3 items-center">
                  <div className="w-9 h-9 rounded-xl bg-accent/25 flex items-center justify-center text-accent shrink-0 border border-accent/20">
                    <svg className="w-5 h-5" viewBox="0 0 48 48" fill="none">
                      <path d="M16 8C13 8 10 9 10 13C10 16 13 19 13 22" stroke="currentColor" strokeWidth="3" strokeLinecap="round"/>
                      <path d="M32 8C35 8 38 9 38 13C38 16 35 19 35 22" stroke="currentColor" strokeWidth="3" strokeLinecap="round"/>
                      <path d="M29.5 28C27.5 26 24.5 26 22.5 28C20.5 30 20.5 33 22.5 35L29.5 42L36.5 35C38.5 33 38.5 30 36.5 28C34.5 26 31.5 26 29.5 28Z" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                  <div>
                    <span className="text-[10px] font-bold text-accent tracking-widest uppercase block">Fiji Dental Care</span>
                    <p className="text-[11px] text-[#F8F3EB] leading-normal font-sans font-semibold mt-0.5">Specialist Dental Care, Rooted in Hosur</p>
                  </div>
                </div>
              </div>

            </div>

            {/* Middle Row: Editorial Paragraph Connecting Layout */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch pt-12">
              
              {/* Left Paragraphs */}
              <div className="col-span-1 md:col-span-1 lg:col-span-5 flex flex-col justify-between text-left text-sm md:text-base text-muted-foreground leading-relaxed font-sans">
                <div className="border-b border-accent/15 pb-8 mb-8 flex-grow">
                  <p>
                    Too often, patients feel they have to choose between a "friendly neighborhood dentist" and a "specialist clinic." At Fiji Dental Care, you get both. Our practice is led by a qualified Prosthodontist and Implantologist, which means the same level of precision you'd expect from a specialist center in a major city is available right here in Hosur — without the need to travel to Chennai or Bangalore for advanced procedures like dental implants, crowns, bridges, or full-mouth rehabilitation.
                  </p>
                </div>
                <div className="flex-grow pt-2">
                  <p>
                    We've designed every part of the patient journey with care. From the moment you walk in, our reception and clinical teams are focused on making you feel informed and at ease — not rushed, not talked over, and never left guessing about your treatment or its cost.
                  </p>
                </div>
              </div>

              {/* Center Emblem Column */}
              <div className="col-span-1 md:col-span-2 lg:col-span-2 flex flex-col items-center justify-center text-center relative py-8 lg:py-0 h-full">
                <div className="relative w-36 h-36 rounded-full border border-accent/20 flex items-center justify-center bg-[#FFF8F0] dark:bg-[#1A120B] shadow-xl z-20">
                  {/* Decorative Left Connectors */}
                  <div className="hidden lg:block absolute right-full top-1/2 -translate-y-1/2 w-12 h-[1.5px] bg-accent/20 pointer-events-none">
                    <span className="absolute left-0 top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-accent border border-[#FFF8F0] dark:border-[#1A120B]" />
                    <span className="absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-accent border border-[#FFF8F0] dark:border-[#1A120B]" />
                    <span className="absolute right-0 top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-accent border border-[#FFF8F0] dark:border-[#1A120B]" />
                  </div>
                  {/* Decorative Right Connectors */}
                  <div className="hidden lg:block absolute left-full top-1/2 -translate-y-1/2 w-12 h-[1.5px] bg-accent/20 pointer-events-none">
                    <span className="absolute left-0 top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-accent border border-[#FFF8F0] dark:border-[#1A120B]" />
                    <span className="absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-accent border border-[#FFF8F0] dark:border-[#1A120B]" />
                    <span className="absolute right-0 top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-accent border border-[#FFF8F0] dark:border-[#1A120B]" />
                  </div>

                  <div className="w-28 h-28 rounded-full border border-accent/25 flex items-center justify-center bg-[#F8F3EB]/35 shadow-inner">
                    <svg className="w-12 h-12 text-accent" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M16 8C13 8 10 9 10 13C10 16 13 19 13 22C13 25 10 29 10 32C10 34 11 35 13 35C16 35 17 32 19 32C20 32 20.5 33 21 34" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/>
                      <path d="M32 8C35 8 38 9 38 13C38 16 35 19 35 22C35 23.5 35.5 25 36 26" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/>
                      <path d="M29.5 28C27.5 26 24.5 26 22.5 28C20.5 30 20.5 33 22.5 35L29.5 42L36.5 35C38.5 33 38.5 30 36.5 28C34.5 26 31.5 26 29.5 28Z" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                      <path d="M22.5 8C25 8 26.5 9.5 28 8C29.5 6.5 31 8 32 8" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/>
                    </svg>
                  </div>
                </div>

                <div className="pt-4 text-xs md:text-[13px] text-foreground font-serif italic leading-relaxed max-w-[220px] text-center mx-auto">
                  “At the heart of it, Fiji Dental Care exists to make excellent dentistry accessible, understandable, and comfortable — for every member of your family, at every stage of life.”
                </div>
              </div>

              {/* Right Paragraphs */}
              <div className="col-span-1 md:col-span-1 lg:col-span-5 flex flex-col justify-between text-left text-sm md:text-base text-muted-foreground leading-relaxed font-sans">
                <div className="border-b border-accent/15 pb-8 mb-8 flex-grow">
                  <p>
                    Every treatment plan begins with a thorough consultation, a clear explanation of your options, and transparent pricing before any procedure begins.
                  </p>
                </div>
                <div className="border-b border-accent/15 py-8 mb-8 flex-grow">
                  <p>
                    Our clinic is equipped with modern dental technology and follows strict sterilization and infection-control protocols, so you can be confident that hygiene and safety are never an afterthought. Whether you're bringing your child in for their very first dental visit, seeking a smile makeover ahead of a big event, or need a same-day emergency consultation, our team adapts to your needs — not the other way around.
                  </p>
                </div>
                <div className="flex-grow pt-2">
                  <p>
                    We also understand that dental care is an ongoing relationship, not a one-time visit. That's why we offer flexible membership plans and payment options for individuals, families, and seniors, making preventive care and long-term treatment easier to plan for and stick with.
                  </p>
                </div>
              </div>

            </div>

            {/* Bottom Row: Three Redesigned Highlights Horizontal Footer Panel */}
            <div className="pt-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
                
                {/* Highlight 1 */}
                <div className="p-8 rounded-3xl border border-border/80 bg-[#F8F3EB] dark:bg-[#2D2118]/25 flex gap-4 items-start shadow-sm hover:border-accent/30 transition-all duration-300">
                  <div className="w-12 h-12 rounded-full bg-[#2D2118] text-[#FFF8F0] border-2 border-accent flex items-center justify-center shrink-0">
                    <ShieldCheck className="w-5.5 h-5.5 text-accent" />
                  </div>
                  <div className="space-y-1 text-left">
                    <h4 className="font-extrabold text-foreground font-serif text-sm">Specialist Expertise</h4>
                    <p className="text-xs text-muted-foreground leading-relaxed">Prosthodontist & Implantologist led care you can trust.</p>
                  </div>
                </div>

                {/* Highlight 2 */}
                <div className="p-8 rounded-3xl border border-border/80 bg-[#F8F3EB] dark:bg-[#2D2118]/25 flex gap-4 items-start shadow-sm hover:border-accent/30 transition-all duration-300">
                  <div className="w-12 h-12 rounded-full bg-[#2D2118] text-[#FFF8F0] border-2 border-accent flex items-center justify-center shrink-0">
                    <User className="w-5.5 h-5.5 text-accent" />
                  </div>
                  <div className="space-y-1 text-left">
                    <h4 className="font-extrabold text-foreground font-serif text-sm">Patient-First Approach</h4>
                    <p className="text-xs text-muted-foreground leading-relaxed">Your comfort, clarity & confidence are our priority.</p>
                  </div>
                </div>

                {/* Highlight 3 */}
                <div className="p-8 rounded-3xl border border-border/80 bg-[#F8F3EB] dark:bg-[#2D2118]/25 flex gap-4 items-start shadow-sm hover:border-accent/30 transition-all duration-300">
                  <div className="w-12 h-12 rounded-full bg-[#2D2118] text-[#FFF8F0] border-2 border-accent flex items-center justify-center shrink-0">
                    <Heart className="w-5.5 h-5.5 text-accent" />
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

        {/* 4. Meet the Dentist Section (Premium profile showcase) */}
        <section className="py-24 md:py-32 bg-[#F8F3EB]/40 dark:bg-[#2D2118]/10 border-b border-border/40 relative overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 items-center">
              
              {/* Profile Image (Left Side) */}
              <div className="lg:col-span-5 flex justify-center relative">
                <div className="absolute inset-0 bg-accent/5 rounded-full blur-3xl pointer-events-none" />
                <div className="w-full max-w-md aspect-[4/5] rounded-[36px] overflow-hidden relative shadow-3xl border border-accent/25 bg-[#F8F3EB] p-[1.5px] group">
                  <div className="absolute inset-0 w-full h-full rounded-[33px] overflow-hidden">
                    <Image 
                      src={doctorContent.profileImage} 
                      alt={`${doctorContent.doctorName} MDS portrait`} 
                      fill
                      sizes="(max-w-768px) 100vw, 450px"
                      className="object-cover transition-transform duration-750 group-hover:scale-[1.02] mix-blend-luminosity hover:mix-blend-normal"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#4A3428]/35 via-transparent to-transparent opacity-65" />
                  </div>
                </div>
              </div>

              {/* Dentist Details */}
              <motion.div 
                className="lg:col-span-7 space-y-8 text-left"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-100px" }}
                variants={fadeInVariants}
              >
                <div className="space-y-4">
                  <span className="text-[10px] font-bold tracking-widest text-accent uppercase bg-accent/10 px-3.5 py-1.5 rounded-full inline-block font-sans">
                    Meet Dr. Ajila Theresita
                  </span>
                  <h2 className="text-3xl md:text-5xl font-extrabold text-foreground font-serif leading-tight">
                    Meet {doctorContent.doctorName}
                  </h2>
                </div>
                
                <p className="text-sm md:text-base text-muted-foreground leading-relaxed font-sans">
                  {doctorContent.bio}
                </p>

                <div className="text-xs font-bold text-accent tracking-widest font-sans uppercase bg-accent/10 px-4 py-2 rounded-lg border border-accent/20 w-fit">
                  {doctorContent.qualifications}
                </div>

                <div className="p-6 md:p-8 rounded-[24px] border-l-4 border-accent bg-[#FFF8F0] dark:bg-[#2D2118]/25 pl-8 italic relative">
                  <span className="absolute top-2 left-3 text-accent/15 text-6xl font-serif select-none">“</span>
                  <p className="text-sm md:text-base font-medium text-foreground/90 font-serif leading-relaxed relative z-10">
                    "My goal is to give every patient a smile that feels natural, functions perfectly, and lasts a lifetime."
                  </p>
                  <cite className="block text-[10px] uppercase font-bold tracking-widest text-accent mt-3 not-italic font-sans">— {doctorContent.doctorName}</cite>
                </div>

                <div className="pt-2 font-sans">
                  <Link href="/appointment">
                    <Button variant="premium" className="bg-[#4A3428] text-[#FFF8F0] dark:bg-[#FFF8F0] dark:text-[#4A3428] border border-[#C9A66B]/30 hover:bg-[#6B4F3F] hover:text-white font-bold shadow-xl shadow-black/10 px-8 py-6 rounded-2xl btn-magnetic transition-all duration-300 text-sm">
                      Book a Consultation with Dr. Ajila
                    </Button>
                  </Link>
                </div>
              </motion.div>

            </div>
          </div>
        </section>

        {/* 5. Our Services Section (Luxury Bento Grid) */}
        <section className="py-24 md:py-32 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-b border-border/40">
          <div className="text-center mb-20 space-y-4">
            <span className="text-[10px] font-bold tracking-widest text-accent uppercase">
              Our Services
            </span>
            <h2 className="text-3xl md:text-5xl font-extrabold text-foreground font-serif">
              {content.servicesHeading}
            </h2>
            <p className="text-xs md:text-sm text-muted-foreground font-sans max-w-2xl mx-auto">
              {content.servicesDescription}
            </p>
          </div>

          {/* Bento Grid */}
          <motion.div 
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
          >
            {homepageServices.map((service, idx) => (
              <motion.div 
                key={idx} 
                variants={itemVariants}
                className={`group rounded-3xl bg-gradient-to-b from-accent/20 to-border/20 dark:from-accent/10 dark:to-border/5 hover:from-accent/35 transition-all duration-500 flex flex-col justify-between p-[1.5px] ${service.gridSpan}`}
              >
                <div className="h-full rounded-[22px] bg-[#F8F3EB]/60 dark:bg-[#2D2118]/85 p-6 flex flex-col justify-between overflow-hidden relative">
                  
                  <div className="space-y-6">
                    <div className="w-full aspect-[16/9] rounded-2xl overflow-hidden relative border border-border/40 shadow-sm">
                      <Image 
                        src={service.image} 
                        alt={service.title} 
                        fill
                        sizes="(max-w-768px) 100vw, (max-w-1200px) 50vw, 33vw"
                        className="object-cover object-bottom transition-transform duration-750 group-hover:scale-103"
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <h3 className="text-xl font-bold text-foreground font-serif group-hover:text-accent transition-colors duration-300">
                        {service.title}
                      </h3>
                      <p className="text-xs text-muted-foreground leading-relaxed font-sans line-clamp-2">
                        {service.desc}
                      </p>
                    </div>
                  </div>

                  <div className="mt-8 pt-5 border-t border-border/40 flex justify-between items-center text-xs font-bold text-accent font-sans">
                    <span className="text-[10px] tracking-wide text-muted-foreground uppercase">Specialist Program</span>
                    <Link href={`/services/${service.slug}`}>
                      <Button className="bg-accent/15 border border-accent/25 hover:bg-accent text-accent hover:text-primary-foreground font-extrabold text-xs px-5 py-2.5 rounded-xl transition-all duration-300 flex items-center gap-1.5">
                        View Details <ArrowRight className="w-3.5 h-3.5" />
                      </Button>
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          <div className="text-center mt-16 font-sans">
            <Link href="/services">
              <Button variant="outline" className="border-border hover:bg-secondary/10 px-10 py-6 rounded-2xl text-sm transition-all duration-300">
                View All Services →
              </Button>
            </Link>
          </div>
        </section>

        {/* 6. Why Choose Us Section (Interactive cards) */}
        <section className="py-24 md:py-32 bg-[#F8F3EB]/40 dark:bg-[#2D2118]/10 border-b border-border/40 relative overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            
            <div className="text-center mb-16 space-y-3">
              <span className="text-[10px] font-bold tracking-widest text-accent uppercase">
                Why Choose Us
              </span>
              <h2 className="text-3xl md:text-5xl font-extrabold text-foreground font-serif">
                Why Patients Choose Fiji Dental Care
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto font-sans">
              {whyChooseUsPoints.map((point, idx) => (
                <motion.div 
                  key={idx}
                  className="p-6 md:p-8 rounded-[28px] border border-border bg-[#FFF8F0] dark:bg-[#2D2118]/30 flex flex-col justify-between gap-6 shadow-sm hover:border-accent/40 hover:scale-[1.01] transition-all duration-300"
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "-100px" }}
                  variants={fadeInVariants}
                >
                  <div className="w-10 h-10 rounded-2xl bg-accent/10 border border-accent/25 flex items-center justify-center text-accent shrink-0 shadow-inner">
                    <CheckCircle2 className="w-5 h-5" />
                  </div>
                  <p className="text-sm md:text-base font-bold text-foreground leading-normal font-serif">{point}</p>
                </motion.div>
              ))}
            </div>

          </div>
        </section>

        {/* 7. Smile Gallery / Before-After Teaser */}
        <section className="py-24 md:py-32 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-b border-border/40">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 items-center">
            
            {/* Masonry Layout Images */}
            <div className="lg:col-span-6 grid grid-cols-12 gap-6 relative">
              <div className="absolute inset-0 bg-accent/5 rounded-full blur-3xl pointer-events-none" />
              
              <div className="col-span-6 space-y-6">
                <div className="w-full aspect-[4/3] rounded-3xl overflow-hidden relative border border-border/50 shadow-md">
                  <Image src="/images/smile makeover before.jpg.jpeg" alt="Transformation before" fill className="object-cover" />
                  <div className="absolute top-3 left-3 bg-black/60 text-white font-bold text-[9px] uppercase px-3 py-1 rounded-full">Before</div>
                </div>
              </div>

              <div className="col-span-6 space-y-6 pt-12">
                <div className="w-full aspect-[4/3] rounded-3xl overflow-hidden relative border border-border/50 shadow-md">
                  <Image src="/images/smile makeover after.jpg.jpeg" alt="Transformation after" fill className="object-cover" />
                  <div className="absolute top-3 left-3 bg-accent text-primary-foreground font-bold text-[9px] uppercase px-3 py-1 rounded-full">After</div>
                </div>
              </div>
            </div>

            {/* Content */}
            <motion.div 
              className="lg:col-span-6 space-y-6 text-left"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={fadeInVariants}
            >
              <span className="text-[10px] font-bold tracking-widest text-accent uppercase bg-accent/10 px-3.5 py-1.5 rounded-full inline-block font-sans">
                Smile Gallery
              </span>
              <h2 className="text-3xl md:text-5xl font-extrabold text-foreground font-serif leading-tight">
                Real Smiles, Real Transformations
              </h2>
              <p className="text-sm md:text-base text-muted-foreground leading-relaxed font-sans">
                See the difference specialist care can make. Browse our gallery of smile transformations achieved through implants, cosmetic treatments, and full-mouth restorations.
              </p>
              <div className="pt-2 font-sans">
                <Link href="/smile-gallery">
                  <Button variant="premium" className="bg-[#4A3428] text-[#FFF8F0] dark:bg-[#FFF8F0] dark:text-[#4A3428] border border-[#C9A66B]/30 hover:bg-[#6B4F3F] hover:text-white font-bold shadow-xl shadow-black/10 px-8 py-5.5 rounded-2xl btn-magnetic transition-all duration-300 text-sm">
                    View Smile Gallery →
                  </Button>
                </Link>
              </div>
            </motion.div>

          </div>
        </section>

        {/* 8. Membership / Payment Plans Teaser */}
        <section className="py-24 md:py-32 bg-[#F8F3EB]/40 dark:bg-[#2D2118]/10 border-b border-border/40 relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
              
              <motion.div 
                className="lg:col-span-7 space-y-6 text-left"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-100px" }}
                variants={fadeInVariants}
              >
                <span className="text-[10px] font-bold tracking-widest text-accent uppercase bg-accent/10 px-3.5 py-1.5 rounded-full inline-block font-sans">
                  Affordable Care
                </span>
                <h2 className="text-3xl md:text-5xl font-extrabold text-foreground font-serif leading-tight">
                  Quality Dental Care, Made Affordable
                </h2>
                <p className="text-sm md:text-base text-muted-foreground leading-relaxed font-sans">
                  We offer flexible membership plans for individuals, families, and seniors, along with easy payment options — so quality dental care is always within reach.
                </p>
                <div className="pt-2 font-sans">
                  <Link href="/membership-plans">
                    <Button variant="premium" className="bg-[#4A3428] text-[#FFF8F0] dark:bg-[#FFF8F0] dark:text-[#4A3428] border border-[#C9A66B]/30 hover:bg-[#6B4F3F] hover:text-white font-bold shadow-xl shadow-black/10 px-8 py-5.5 rounded-2xl btn-magnetic transition-all duration-300 text-sm">
                      Explore Membership Plans →
                    </Button>
                  </Link>
                </div>
              </motion.div>

              <div className="lg:col-span-5 flex justify-center">
                <div className="w-full max-w-md aspect-[4/3] rounded-3xl overflow-hidden relative shadow-2xl border border-accent/25 bg-[#FFF8F0] p-[1.5px]">
                  <div className="absolute inset-0 w-full h-full rounded-[23px] overflow-hidden">
                    <Image src="/images/IMG-20260718-WA0012.jpg.jpeg" alt="Clinic reception desk" fill className="object-cover" />
                  </div>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* 9. Testimonials Section (Interactive Carousel) */}
        <TestimonialsGrid />

        {/* 10. Location & Contact Section (Interactive premium layout) */}
        <section className="py-24 md:py-32 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-b border-border/40 relative">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-stretch">
            
            {/* Contact Details */}
            <motion.div 
              className="lg:col-span-5 space-y-6 text-left flex flex-col justify-center"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={fadeInVariants}
            >
              <span className="text-[10px] font-bold tracking-widest text-accent uppercase bg-accent/10 px-3 py-1 rounded-full inline-block font-sans">
                Contact
              </span>
              <h2 className="text-3xl md:text-4xl font-extrabold text-foreground font-serif leading-tight">
                Visit Us in Hosur
              </h2>
              <p className="text-sm text-muted-foreground leading-relaxed font-sans">
                We'd love to welcome you to Fiji Dental Care. Book your appointment today and take the first step toward a healthier, more confident smile.
              </p>

              <div className="space-y-4 text-xs font-sans text-muted-foreground pt-6 border-t border-border/50">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4.5 h-4.5 text-accent shrink-0 mt-0.5" />
                  <p>📍 Address: M579, Vruksha Plaza, Shop no. 4, Rayakotta Housing Board, Phase 10, Hosur - 635109</p>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="w-4.5 h-4.5 text-accent shrink-0" />
                  <p>📞 Phone: +91 94421 57174</p>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="w-4.5 h-4.5 text-accent shrink-0" />
                  <p>✉️ Email: doctor@fijidentalcare.in</p>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="w-4.5 h-4.5 text-accent shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-foreground">Clinic Hours:</p>
                    <p className="text-xs text-muted-foreground leading-normal">
                      Mon, Wed–Sun: 11:00 AM – 8:00 PM<br />
                      Tue: 4:00 PM – 8:00 PM
                    </p>
                    <p className="text-[10px] text-muted-foreground italic font-medium">Open all days with Tuesday evening hours</p>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-4 pt-6 font-sans">
                <Link href="/appointment">
                  <Button className="bg-[#4A3428] text-[#FFF8F0] dark:bg-[#FFF8F0] dark:text-[#4A3428] font-bold btn-magnetic rounded-2xl px-6 py-5 flex items-center gap-2 text-xs border border-accent/20">
                    Book an Appointment
                  </Button>
                </Link>
                <a 
                  href="https://www.google.com/maps/place/12%C2%B043'24.1%22N+77%C2%B049'48.9%22E/@12.723353,77.83024,17z/data=!3m1!4b1!4m4!3m3!8m2!3d12.723353!4d77.83024!18m1!1e1?entry=ttu&g_ep=EgoyMDI2MDcxNS4wIKXMDSoASAFQAw%3D%3D"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Button variant="outline" className="border-border text-foreground hover:bg-secondary/15 rounded-2xl px-6 py-5 flex items-center gap-2 text-xs">
                    Get Directions
                  </Button>
                </a>
              </div>
            </motion.div>

            {/* Interactive Map Visual */}
            <div className="lg:col-span-7 rounded-[32px] border border-border overflow-hidden min-h-[350px] relative shadow-2xl p-[1px] bg-gradient-to-b from-accent/25 to-border">
              <iframe
                title="Fiji Dental Care Google Map location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3890.3533835492196!2d77.82805131536854!3d12.723352991024355!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTLCsDQzJzI0LjEiTiA3N8KwNDknNDguOSJF!5e0!3m2!1sen!2sin!4v1689623812891!5m2!1sen!2sin"
                className="absolute inset-0 w-full h-full border-none opacity-85 dark:invert dark:opacity-75 rounded-[30px]"
                allowFullScreen
                loading="lazy"
              />
            </div>

          </div>
        </section>

        {/* 11. Final Call-to-Action Banner (Large immersive banner) */}
        <section className="py-24 md:py-32 bg-[#2D2118] text-white border-t border-[#4A3428] relative overflow-hidden text-center">
          <div className="absolute inset-0 bg-[radial-gradient(rgba(201,166,107,0.06)_1.5px,transparent_1.5px)] bg-[size:2.5rem_2.5rem] pointer-events-none" />
          
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-8">
            <h2 className="text-3xl md:text-6xl font-extrabold font-serif leading-tight">
              Ready for a Healthier, More Confident Smile?
            </h2>
            <p className="text-sm md:text-base text-[#E7D8C9]/70 max-w-xl mx-auto font-sans leading-relaxed">
              Book your appointment with Dr. Ajila Theresita today.
            </p>
            <div className="pt-4 font-sans">
              <Link href="/appointment">
                <Button className="bg-accent hover:bg-accent/90 text-primary-foreground font-bold btn-magnetic shadow-2xl shadow-accent/25 px-10 py-7 rounded-2xl text-sm transition-all duration-300">
                  Book Now
                </Button>
              </Link>
            </div>
          </div>
        </section>

      </article>
    </>
  );
}
export const dynamic = 'force-static';
