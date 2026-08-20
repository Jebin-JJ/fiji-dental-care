"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { 
  Calendar, 
  Phone, 
  Star, 
  ShieldCheck, 
  Award, 
  CheckCircle2, 
  Sparkles, 
  Clock, 
  MapPin, 
  ArrowRight,
  Stethoscope,
  Smile,
  Zap,
  Activity
} from 'lucide-react';
import { FloatingTooth, FloatingImplant, FloatingParticles, MouseTiltContainer } from '@/components/shared/three-d-decorations';
import { useCmsContent } from '@/hooks/use-cms-content';

const fallbackHome = {
  heroTitle: 'Your Smile, Our Specialty',
  heroSubtitle: 'Advanced Prosthodontic & Implant Care in the Heart of Hosur',
  heroDescription: 'Led by Dr. Ajila Theresita, MDS — Prosthodontist & Implantologist — Fiji Dental Care combines specialist expertise with warm, patient-first dentistry for the whole family.',
  heroCtaText: 'Book an Appointment',
  heroImageUrl: '/images/IMG-20260718-WA0017.jpg.jpeg',
};

const specialties = [
  {
    id: 'implants',
    name: 'Dental Implants',
    icon: Zap,
    tag: 'Advanced 3D Implantology',
    desc: 'Permanent, natural-looking replacement for missing teeth with computer-guided surgical precision.',
    stat: '99.2%',
    statLabel: 'Success Rate',
    image: '/images/IMG-20260718-WA0017.jpg.jpeg',
    badge: 'Lifetime Durability'
  },
  {
    id: 'prosthodontics',
    name: 'Prosthodontics & FMR',
    icon: Stethoscope,
    tag: 'Specialist MDS Care',
    desc: 'Full mouth rehabilitation, custom crowns, bridges and precision dentures engineered for perfect bite.',
    stat: '12+ Yrs',
    statLabel: 'Specialist Experience',
    image: '/images/IMG-20260718-WA0019.jpg.jpeg',
    badge: 'MDS Specialist Led'
  },
  {
    id: 'cosmetics',
    name: 'Cosmetic Dentistry',
    icon: Smile,
    tag: 'Smile Makeover',
    desc: 'Veneers, teeth whitening, and alignment aesthetics designed to give you a radiant, confident smile.',
    stat: '350+',
    statLabel: 'Smile Transformations',
    image: '/images/IMG-20260718-WA0021.jpg.jpeg',
    badge: 'Ultra-Natural Finish'
  },
  {
    id: 'laser',
    name: 'Painless Laser Care',
    icon: Activity,
    tag: 'Gentle & Anxiety-Free',
    desc: 'Minimally invasive laser therapy, painless root canals, and family-friendly comfort for all ages.',
    stat: '100%',
    statLabel: 'Sterile & Safe',
    image: '/images/IMG-20260718-WA0024.jpg.jpeg',
    badge: 'Zero-Pain Guarantee'
  }
];

export function Hero() {
  const content = useCmsContent('home', fallbackHome);
  const [activeSpecialty, setActiveSpecialty] = useState(specialties[0]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 24 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { type: 'spring' as const, stiffness: 100, damping: 18 } 
    },
  };

  return (
    <section 
      className="relative min-h-[90vh] flex items-center justify-center overflow-hidden py-12 lg:py-16 bg-[#FFF8F0]"
    >
      {/* Dynamic Background Glows */}
      <div className="absolute top-12 left-[8%] w-80 h-80 bg-[#C9A66B]/10 rounded-full blur-3xl pointer-events-none animate-pulse-slow" />
      <div className="absolute bottom-10 right-[8%] w-[30rem] h-[30rem] bg-[#E7D8C9]/35 rounded-full blur-3xl pointer-events-none animate-pulse-slow" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[45rem] h-[45rem] bg-[#F8F3EB]/60 rounded-full blur-[100px] pointer-events-none -z-10" />
      
      {/* High-end Subtle Geometric Grid Pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(rgba(201,166,107,0.08)_1px,transparent_1px)] bg-[size:2.5rem_2.5rem] pointer-events-none" />

      {/* Floating 3D Tooth & Implant accents */}
      <FloatingTooth className="absolute top-[14%] left-[4%] hidden lg:block opacity-40 hover:opacity-80 transition-opacity" />
      <FloatingImplant className="absolute bottom-[16%] left-[6%] hidden lg:block opacity-40 hover:opacity-80 transition-opacity" />
      <FloatingTooth className="absolute top-[18%] right-[4%] hidden lg:block opacity-40 hover:opacity-80 transition-opacity" />
      
      {/* Drifting subtle particles */}
      <FloatingParticles />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        
        {/* Top Innovation Live Status Bar */}
        <motion.div 
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex flex-wrap items-center justify-between gap-3 pb-6 mb-4 border-b border-[#E7D8C9]/60"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F8F3EB] border border-[#E7D8C9] shadow-xs text-xs font-semibold text-[#4A3428]">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span>Clinic Open Today • 11:00 AM – 8:00 PM</span>
          </div>

          <div className="hidden sm:flex items-center gap-4 text-xs font-medium text-[#6B4F3F]">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-[#C9A66B]" />
              Bagalur Road, Opp. CSI Church, Hosur
            </span>
            <span className="w-1 h-1 rounded-full bg-[#C9A66B]" />
            <span className="inline-flex items-center gap-1 text-[#4A3428] font-bold">
              <Sparkles className="w-3.5 h-3.5 text-[#C9A66B]" />
              MDS Specialist Clinic
            </span>
          </div>
        </motion.div>

        {/* Main Hero Split Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          
          {/* Left Column: Innovative Typography & Quick Action Engine */}
          <motion.div 
            className="lg:col-span-7 space-y-6 text-left"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {/* Tagline Badge */}
            <motion.div variants={itemVariants} className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#C9A66B]/40 bg-[#C9A66B]/10 text-[#6B4F3F] text-xs font-bold tracking-wide shadow-xs">
              <Sparkles className="w-3.5 h-3.5 text-[#C9A66B]" />
              <span>Painless, Specialist-Led Dental Care</span>
            </motion.div>

            {/* Main Headline with Serif Typography */}
            <motion.h1 variants={itemVariants} className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight leading-[1.08] text-[#2D2118] font-serif">
              Transform Your Smile with{' '}
              <span className="relative inline-block">
                <span className="bg-gradient-to-r from-[#4A3428] via-[#C9A66B] to-[#4A3428] bg-clip-text text-transparent">
                  Specialist Precision
                </span>
                <span className="absolute -bottom-1 left-0 right-0 h-1.5 bg-[#C9A66B]/30 rounded-full"></span>
              </span>
            </motion.h1>

            {/* Sub-headline */}
            <motion.p variants={itemVariants} className="text-base sm:text-lg text-[#6B4F3F] leading-relaxed max-w-2xl">
              Led by <strong className="text-[#2D2118] font-semibold">Dr. Ajila Theresita, MDS</strong> (Prosthodontist & Implantologist), Fiji Dental Care delivers computerized implants, cosmetic smile designing, and comprehensive family care in a warm, relaxing environment in Hosur.
            </motion.p>

            {/* Interactive Specialty Selector Pills (Instant Switcher) */}
            <motion.div variants={itemVariants} className="space-y-2.5 pt-1">
              <p className="text-[11px] uppercase tracking-wider font-bold text-[#6B4F3F]">
                Explore Specialist Treatments:
              </p>
              <div className="flex flex-wrap gap-2">
                {specialties.map((spec) => {
                  const Icon = spec.icon;
                  const isSelected = activeSpecialty.id === spec.id;
                  return (
                    <button
                      key={spec.id}
                      onClick={() => setActiveSpecialty(spec)}
                      className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all duration-200 cursor-pointer border-2 ${
                        isSelected
                          ? 'bg-[#4A3428] text-[#FFF8F0] border-[#4A3428] shadow-md shadow-[#4A3428]/20 scale-102'
                          : 'bg-white text-[#3d2b21] border-[#E7D8C9] hover:border-[#C9A66B] hover:bg-[#F8F3EB] hover:text-[#1A120B] hover:shadow-xs hover:scale-[1.01]'
                      }`}
                    >
                      <Icon className={`w-3.5 h-3.5 ${isSelected ? 'text-[#C9A66B]' : 'text-[#6B4F3F]'}`} />
                      <span>{spec.name}</span>
                    </button>
                  );
                })}
              </div>
            </motion.div>

            {/* Primary Action Buttons */}
            <motion.div variants={itemVariants} className="flex flex-wrap items-center gap-3.5 pt-2">
              <Link href="/appointment">
                <Button 
                  size="lg" 
                  className="h-13 px-7 rounded-xl flex items-center gap-2.5 group shadow-lg shadow-[#C9A66B]/25 bg-[#C9A66B] hover:bg-[#4A3428] text-[#FFF8F0] hover:text-white font-bold text-sm tracking-wide transition-all duration-300 hover:shadow-xl hover:shadow-[#4A3428]/20 hover:-translate-y-0.5 cursor-pointer border border-[#C9A66B]/40 hover:border-[#4A3428]"
                >
                  <Calendar className="w-4.5 h-4.5 group-hover:scale-110 transition-transform text-[#FFF8F0]" />
                  <span>Book Priority Appointment</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform text-[#FFF8F0]" />
                </Button>
              </Link>
              
              <a href="tel:+919442157174">
                <Button 
                  variant="outline" 
                  size="lg" 
                  className="h-13 px-6 rounded-xl flex items-center gap-2 border-2 border-[#E7D8C9] bg-white text-[#2D2118] hover:bg-[#4A3428] hover:border-[#4A3428] hover:text-[#FFF8F0] font-bold text-sm shadow-xs hover:shadow-lg hover:shadow-[#4A3428]/15 transition-all duration-300 hover:-translate-y-0.5 cursor-pointer group"
                >
                  <Phone className="w-4 h-4 text-[#C9A66B] group-hover:text-[#FFF8F0] transition-colors" />
                  <span className="font-bold text-[#2D2118] group-hover:text-[#FFF8F0] transition-colors">+91 94421 57174</span>
                </Button>
              </a>
            </motion.div>

            {/* Trust Metrics Bar */}
            <motion.div variants={itemVariants} className="grid grid-cols-3 gap-4 pt-4 border-t border-[#E7D8C9]/80 max-w-lg">
              <div className="space-y-0.5">
                <div className="flex items-center gap-1.5">
                  <span className="font-extrabold text-[#2D2118] text-xl font-serif">4.9</span>
                  <div className="flex text-[#C9A66B]">
                    <Star className="w-3.5 h-3.5 fill-current" />
                  </div>
                </div>
                <p className="text-[10px] text-[#6B4F3F] uppercase font-bold tracking-wider">350+ Google Reviews</p>
              </div>

              <div className="space-y-0.5">
                <div className="flex items-center gap-1.5 text-[#C9A66B]">
                  <ShieldCheck className="w-4.5 h-4.5" />
                  <span className="font-extrabold text-[#2D2118] text-xl font-serif">100%</span>
                </div>
                <p className="text-[10px] text-[#6B4F3F] uppercase font-bold tracking-wider">Sterile Protocol</p>
              </div>

              <div className="space-y-0.5">
                <div className="flex items-center gap-1.5 text-[#C9A66B]">
                  <Award className="w-4.5 h-4.5" />
                  <span className="font-extrabold text-[#2D2118] text-xl font-serif">12+</span>
                </div>
                <p className="text-[10px] text-[#6B4F3F] uppercase font-bold tracking-wider">Years Experience</p>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Column: 3D Interactive Innovation Bento Display */}
          <motion.div 
            className="lg:col-span-5 relative"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <MouseTiltContainer className="relative w-full aspect-[4/4.5] sm:aspect-square lg:aspect-[4/4.6] max-w-[480px] mx-auto rounded-3xl p-3 bg-gradient-to-br from-white/90 via-[#F8F3EB]/90 to-[#E7D8C9]/60 border border-white shadow-2xl backdrop-blur-md">
              
              {/* Inner Showcase Card with Active Visual & Dynamic Content */}
              <div className="relative w-full h-full rounded-2xl overflow-hidden bg-[#2D2118] flex flex-col justify-between p-6 sm:p-7 text-white">
                
                {/* Background Clinic / Treatment Image with Smooth Crossfade */}
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeSpecialty.id}
                    initial={{ opacity: 0, scale: 1.05 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.4 }}
                    className="absolute inset-0 z-0"
                  >
                    <Image
                      src={activeSpecialty.image}
                      alt={activeSpecialty.name}
                      fill
                      className="object-cover object-center opacity-40 brightness-90 mix-blend-luminosity"
                      priority
                    />
                    {/* Gradient Overlay for Pristine Legibility */}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#1A120B] via-[#2D2118]/80 to-transparent" />
                  </motion.div>
                </AnimatePresence>

                {/* Top Floating Glass Badges */}
                <div className="relative z-10 flex items-start justify-between gap-2">
                  {/* Doctor Verification Pill */}
                  <div className="glass px-3 py-2 rounded-xl border border-white/20 bg-[#FFF8F0]/20 backdrop-blur-md shadow-lg flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-[#C9A66B] flex items-center justify-center text-[#FFF8F0] font-bold text-xs font-serif shadow-xs">
                      AT
                    </div>
                    <div>
                      <h4 className="text-[11px] font-bold text-white leading-tight">Dr. Ajila Theresita</h4>
                      <p className="text-[9px] text-[#C9A66B] font-semibold tracking-wide">MDS • Prosthodontist</p>
                    </div>
                  </div>

                  {/* Active Specialty Badge */}
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeSpecialty.badge}
                      initial={{ opacity: 0, x: 10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -10 }}
                      className="px-3 py-1.5 rounded-lg bg-[#C9A66B]/90 text-[#FFF8F0] text-[10px] font-bold tracking-wider uppercase shadow-md flex items-center gap-1"
                    >
                      <CheckCircle2 className="w-3 h-3" />
                      <span>{activeSpecialty.badge}</span>
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* Center Stat Floating Hologram */}
                <div className="relative z-10 my-auto py-4">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeSpecialty.id}
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -15 }}
                      transition={{ duration: 0.3 }}
                      className="space-y-1.5"
                    >
                      <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md bg-white/15 text-[#C9A66B] text-[10px] font-bold tracking-widest uppercase">
                        {activeSpecialty.tag}
                      </div>
                      <h3 className="text-2xl sm:text-3xl font-extrabold text-white font-serif leading-tight">
                        {activeSpecialty.name}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#E7D8C9] leading-relaxed max-w-sm">
                        {activeSpecialty.desc}
                      </p>
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* Bottom Bento Feature Bar */}
                <div className="relative z-10 pt-4 border-t border-white/15 flex items-center justify-between gap-3">
                  <div className="space-y-0.5">
                    <span className="text-xl sm:text-2xl font-black text-[#C9A66B] font-serif">
                      {activeSpecialty.stat}
                    </span>
                    <p className="text-[10px] text-[#E7D8C9] uppercase font-bold tracking-wider">
                      {activeSpecialty.statLabel}
                    </p>
                  </div>

                  <Link href="/appointment">
                    <button className="px-5 py-2.5 rounded-xl bg-[#FFF8F0] hover:bg-[#C9A66B] text-[#2D2118] hover:text-[#FFF8F0] text-xs font-extrabold flex items-center gap-1.5 shadow-lg transition-all duration-200 hover:scale-105 cursor-pointer group">
                      <span>Reserve Slot</span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#C9A66B] group-hover:text-[#FFF8F0] group-hover:translate-x-0.5 transition-all" />
                    </button>
                  </Link>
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
