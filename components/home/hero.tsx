"use client";

import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Calendar, Phone, Star, ShieldCheck, Award } from 'lucide-react';
import { FloatingTooth, FloatingImplant, FloatingParticles, MouseTiltContainer } from '@/components/shared/three-d-decorations';
import { useCmsContent } from '@/hooks/use-cms-content';

const fallbackHome = {
  heroTitle: 'Your Smile, Our Specialty',
  heroSubtitle: 'Advanced Prosthodontic & Implant Care in the Heart of Hosur',
  heroDescription: 'Led by Dr. Ajila Theresita, MDS — Prosthodontist & Implantologist — Fiji Dental Care combines specialist expertise with warm, patient-first dentistry for the whole family.',
  heroCtaText: 'Book an Appointment',
  heroImageUrl: '/images/hero-bg.jpg',
  servicesHeading: 'Comprehensive Dental Care Under One Roof',
  servicesDescription: 'From routine care to advanced restorative treatments, we offer a full range of dental services for every age and need.',
  whyChooseUsHeading: 'Why Choose Fiji Dental Care'
};

export function Hero() {
  const content = useCmsContent('home', fallbackHome);
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Setup smooth scroll-linked transforms for parallax background
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });
  
  const yBg = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const opacityBg = useTransform(scrollYProgress, [0, 1], [1, 0]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { type: 'spring' as const, stiffness: 100, damping: 20 } 
    },
  };

  return (
    <section 
      ref={containerRef}
      className="relative min-h-[92vh] flex items-center justify-center overflow-hidden py-20 bg-[#FFF8F0] dark:bg-[#1A120B]"
    >
      {/* Background Animated Blobs */}
      <div className="absolute top-20 left-[10%] w-72 h-72 bg-accent/5 rounded-full blur-3xl pointer-events-none animate-pulse-slow" />
      <div className="absolute bottom-20 right-[10%] w-96 h-96 bg-accent/10 rounded-full blur-3xl pointer-events-none animate-pulse-slow" />
      
      {/* Grid Pattern (Aesop/Stripe style) */}
      <div className="absolute inset-0 bg-[radial-gradient(rgba(201,166,107,0.06)_1px,transparent_1px)] bg-[size:3rem_3rem] pointer-events-none" />

      {/* Floating 3D/CSS Tooth & Implant Decorations */}
      <FloatingTooth className="absolute top-[18%] left-[8%] hidden lg:block opacity-60" />
      <FloatingImplant className="absolute bottom-[20%] left-[12%] hidden lg:block opacity-60" />
      <FloatingTooth className="absolute top-[15%] right-[10%] hidden lg:block opacity-60" />
      
      {/* Background drifting particles */}
      <FloatingParticles />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Text Content */}
          <motion.div 
            className="lg:col-span-7 space-y-6 text-left"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {/* Tagline Badge */}
            <motion.div variants={itemVariants} className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-accent/30 bg-accent/10 text-accent text-[10px] font-bold tracking-widest uppercase">
              <span className="w-1.5 h-1.5 rounded-full bg-accent animate-ping" />
              <span>Specialist Care, Rooted in Hosur</span>
            </motion.div>

            {/* Main Headline */}
            <motion.h1 variants={itemVariants} className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight leading-[1.1] text-foreground font-serif">
              {content.heroTitle.split(',').map((part, index) => (
                <React.Fragment key={index}>
                  {index > 0 ? <><br /><span className="bg-gradient-to-r from-accent to-accent/80 bg-clip-text text-transparent">{part}</span></> : part}
                </React.Fragment>
              ))}
            </motion.h1>

            {/* Sub-headline */}
            <motion.h3 variants={itemVariants} className="text-lg sm:text-xl font-bold text-foreground/80 font-serif">
              {content.heroSubtitle}
            </motion.h3>

            {/* Supporting line */}
            <motion.p variants={itemVariants} className="text-sm sm:text-base text-muted-foreground max-w-2xl leading-relaxed">
              {content.heroDescription}
            </motion.p>

            {/* Actions */}
            <motion.div variants={itemVariants} className="flex flex-wrap gap-4 pt-2">
              <Link href="/appointment">
                <Button variant="premium" size="lg" className="flex items-center gap-2 group shadow-lg shadow-accent/25 bg-accent text-primary-foreground font-bold btn-magnetic">
                  <Calendar className="w-4.5 h-4.5 group-hover:scale-110 transition-transform" />
                  <span>{content.heroCtaText}</span>
                </Button>
              </Link>
              <a href="tel:+919442157174">
                <Button variant="outline" size="lg" className="flex items-center gap-2 border-border text-foreground hover:bg-secondary/10">
                  <Phone className="w-4 h-4" />
                  <span>Call Us Now: +91 94421 57174</span>
                </Button>
              </a>
            </motion.div>

            {/* Ratings & Certifications */}
            <motion.div variants={itemVariants} className="grid grid-cols-3 gap-6 pt-6 border-t border-border/80 max-w-lg">
              <div className="space-y-1">
                <div className="flex items-center gap-1">
                  <span className="font-extrabold text-foreground text-lg sm:text-xl font-serif">4.9</span>
                  <div className="flex text-accent">
                    <Star className="w-3.5 h-3.5 fill-current" />
                  </div>
                </div>
                <p className="text-[9px] text-muted-foreground uppercase font-bold tracking-wider">Google Reviews</p>
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-1.5 text-accent">
                  <ShieldCheck className="w-4.5 h-4.5" />
                  <span className="font-extrabold text-foreground text-lg sm:text-xl font-serif">100%</span>
                </div>
                <p className="text-[9px] text-muted-foreground uppercase font-bold tracking-wider">Sterilization</p>
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-1.5 text-accent">
                  <Award className="w-4.5 h-4.5" />
                  <span className="font-extrabold text-foreground text-lg sm:text-xl font-serif">12+</span>
                </div>
                <p className="text-[9px] text-muted-foreground uppercase font-bold tracking-wider">Years Experience</p>
              </div>
            </motion.div>
          </motion.div>

          {/* Visual Presentation */}
          <motion.div 
            className="lg:col-span-5 relative"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            {/* Tilt container for mouse tilt coordinates */}
            <MouseTiltContainer className="relative w-full aspect-square md:max-w-[420px] lg:max-w-none mx-auto rounded-3xl overflow-hidden glass p-4 bg-[#F8F3EB]/40 dark:bg-[#2D2118]/40 shadow-2xl">
              {/* Premium Inner Mockup representing clinic atmosphere */}
              <div className="w-full h-full rounded-2xl bg-gradient-to-br from-[#4A3428] via-[#2D2118] to-[#1A120B] relative overflow-hidden flex flex-col justify-end p-6 md:p-8">
                
                {/* Abstract geometric shapes representing gold glow */}
                <div className="absolute top-1/4 left-1/4 w-40 h-40 bg-accent/5 rounded-full border border-accent/10 blur-xl pointer-events-none" />
                <div className="absolute bottom-1/4 right-1/4 w-32 h-32 bg-accent/10 rounded-full border border-accent/15 blur-xl pointer-events-none" />
                
                {/* Grid pattern */}
                <div className="absolute inset-0 bg-[radial-gradient(rgba(201,166,107,0.1)_1px,transparent_1px)] bg-[size:1.5rem_1.5rem] opacity-35" />

                {/* Floating doctor card preview */}
                <div className="absolute top-6 right-6 glass dark:bg-[#1A120B]/90 p-3.5 rounded-2xl border border-accent/20 flex items-center gap-2.5 shadow-xl backdrop-blur-md animate-float-1">
                  <div className="w-9 h-9 rounded-full bg-accent/20 border border-accent/40 flex items-center justify-center text-accent font-bold text-xs font-serif">
                    AT
                  </div>
                  <div>
                    <h5 className="text-[10px] font-bold text-white font-sans">Dr. Ajila Theresita</h5>
                    <p className="text-[8px] text-accent font-semibold tracking-wider uppercase font-sans">Prosthodontist</p>
                  </div>
                </div>

                <div className="space-y-3 relative z-10">
                  <h4 className="text-xl md:text-2xl font-black text-white leading-tight font-serif">
                    Specialist-Level Dental Care
                  </h4>
                  <p className="text-xs text-[#E7D8C9]/80 leading-relaxed font-sans">
                    Fiji Dental Care is engineered around precision. We merge advanced prosthodontic procedures with a comfortable clinical lounge context so your visit feels entirely relaxed.
                  </p>
                  <div className="flex gap-2 pt-1 font-sans">
                    <span className="text-[9px] font-bold px-2.5 py-1 rounded-md bg-accent/20 border border-accent/30 text-accent uppercase">
                      Implants
                    </span>
                    <span className="text-[9px] font-bold px-2.5 py-1 rounded-md bg-accent/20 border border-accent/30 text-accent uppercase">
                      Prosthodontics
                    </span>
                    <span className="text-[9px] font-bold px-2.5 py-1 rounded-md bg-accent/20 border border-accent/30 text-accent uppercase">
                      Smile Makeover
                    </span>
                  </div>
                </div>
              </div>
            </MouseTiltContainer>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
export default Hero;
