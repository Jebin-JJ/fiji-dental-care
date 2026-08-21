"use client";

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { JsonLd } from '@/components/shared/json-ld';
import { Check, Award, GraduationCap, Users, Heart, Shield, Sparkles, MapPin, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { useCmsContent } from '@/hooks/use-cms-content';

const fallbackAbout = {
  title: 'About Fiji Dental Care',
  subtitle: 'Specialist Dental Care, Rooted in Hosur',
  introduction: 'At Fiji Dental Care, we believe a healthy, confident smile shouldn\'t require compromise — not on quality, not on comfort, and not on trust. Located in Hosur, our clinic was built around a simple idea: that specialist-level dental expertise and genuine, patient-first care can exist in the same place.',
  mission: 'At the heart of it, Fiji Dental Care exists to make excellent dentistry accessible, understandable, and comfortable — for every member of your family, at every stage of life.',
  vision: 'To establish Hosur\'s leading prosthodontic and implant center, providing world-class specialist treatments locally so patients never have to travel for precision oral care.',
  mainImage: '/images/IMG-20260718-WA0019.jpg.jpeg'
};

export default function AboutPage() {
  const content = useCmsContent('about', fallbackAbout);
  const breadcrumbData = {
    items: [
      { name: "Home", url: "https://fijidentalcare.in" },
      { name: "About Us", url: "https://fijidentalcare.in/about" }
    ]
  };

  const beliefs = [
    "Every patient deserves a clear explanation of their treatment and its cost, before any procedure begins.",
    "Good dentistry should be preventive first, not just reactive — helping patients avoid complex problems through regular care.",
    "Advanced procedures like implants and full-mouth rehabilitation should not require leaving your hometown.",
    "A dental visit should never feel rushed, confusing, or intimidating — for a child or an adult."
  ];

  const highlights = [
    "Modern diagnostic and treatment equipment",
    "Strict sterilization and infection-control standards",
    "Comfortable, clean waiting and treatment areas",
    "A calm environment designed to ease dental anxiety",
    "Child-friendly setup for our youngest patients"
  ];

  const differentiators = [
    {
      title: "Specialist Expertise, Locally Available",
      desc: "Advanced prosthodontic and implant care without the need to travel out of Hosur.",
      icon: Award
    },
    {
      title: "Transparent, Patient-First Communication",
      desc: "Clear explanations of diagnosis, treatment options, and costs before you decide.",
      icon: Shield
    },
    {
      title: "Comprehensive Care for the Whole Family",
      desc: "From paediatric dentistry to senior care, all in one clinic.",
      icon: Users
    },
    {
      title: "Modern Standards of Hygiene & Safety",
      desc: "Rigorous sterilization protocols at every step.",
      icon: Sparkles
    },
    {
      title: "Flexible & Affordable Plans",
      desc: "Membership plans and payment options designed to make ongoing care easier to manage.",
      icon: Heart
    }
  ];

  const values = [
    {
      title: "Integrity",
      desc: "Honest diagnosis and treatment recommendations, always in the patient's best interest.",
      num: "01"
    },
    {
      title: "Precision",
      desc: "Specialist-level attention to detail in every procedure, from a simple filling to a full-mouth implant case.",
      num: "02"
    },
    {
      title: "Compassion",
      desc: "Gentle, patience-first care for anxious patients, children, and seniors alike.",
      num: "03"
    },
    {
      title: "Accessibility",
      desc: "Making advanced dental care available and affordable, close to home.",
      num: "04"
    }
  ];

  const stats = [
    { value: "MDS", label: "Prosthodontics", sub: "Dr. MGR University" },
    { value: "6+", label: "Specialties", sub: "Under one roof" },
    { value: "7", label: "Days a Week", sub: "Open Mon – Sun" },
    { value: "Hosur", label: "Based in", sub: "Serving Chennai region" },
  ];


  const fadeIn = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { type: 'spring' as const, stiffness: 70, damping: 15 } }
  };

  const fadeLeft = {
    hidden: { opacity: 0, x: -40 },
    visible: { opacity: 1, x: 0, transition: { type: 'spring' as const, stiffness: 70, damping: 15 } }
  };

  const fadeRight = {
    hidden: { opacity: 0, x: 40 },
    visible: { opacity: 1, x: 0, transition: { type: 'spring' as const, stiffness: 70, damping: 15 } }
  };

  return (
    <>
      <JsonLd type="BreadcrumbList" data={breadcrumbData} />

      <article className="bg-[#FFF8F0] dark:bg-[#1A120B] min-h-screen font-sans text-foreground overflow-hidden relative">
        
        {/* Background Orbs */}
        <div className="absolute top-[5%] left-[-15%] w-[50%] aspect-square rounded-full bg-[radial-gradient(ellipse_at_center,rgba(201,166,107,0.07),transparent_60%)] pointer-events-none" />
        <div className="absolute top-[50%] right-[-20%] w-[60%] aspect-square rounded-full bg-[radial-gradient(ellipse_at_center,rgba(74,52,40,0.05),transparent_60%)] pointer-events-none" />

        {/* ─── 1. Hero Banner ─── */}
        <section className="py-16 md:py-24 bg-[#F8F3EB]/55 dark:bg-[#2D2118]/15 border-b border-border relative overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
              
              <motion.div
                className="lg:col-span-7 space-y-7 text-left"
                initial="hidden"
                animate="visible"
                variants={fadeLeft}
              >
                <span className="text-[10px] font-bold tracking-widest text-accent uppercase bg-accent/15 px-3.5 py-1.5 rounded-full border border-accent/20 inline-flex items-center gap-2">
                  <MapPin className="w-3 h-3" /> Hosur, Tamil Nadu
                </span>
                <h1 className="text-5xl md:text-7xl font-extrabold text-foreground font-serif leading-[1.05] tracking-tight">
                  {content.title}
                </h1>
                <p className="text-lg md:text-2xl text-[#6B4F3F] dark:text-[#E7D8C9] font-serif italic leading-relaxed">
                  {content.subtitle}
                </p>
                <p className="text-sm md:text-base text-muted-foreground leading-relaxed font-sans max-w-xl">
                  {content.introduction}
                </p>
                <div className="flex flex-wrap gap-4 pt-2">
                  <Link href="/appointment">
                    <Button className="bg-[#4A3428] text-[#FFF8F0] font-bold rounded-2xl px-7 py-5 hover:bg-[#6B4F3F] transition-all duration-300 btn-magnetic shadow-lg">
                      Book a Consultation
                    </Button>
                  </Link>
                  <Link href="/services">
                    <Button variant="outline" className="border-border text-foreground hover:bg-secondary/15 rounded-2xl px-7 py-5 flex items-center gap-2">
                      Our Services <ArrowRight className="w-4 h-4" />
                    </Button>
                  </Link>
                </div>
              </motion.div>

              <motion.div
                className="lg:col-span-5 flex justify-center"
                initial="hidden"
                animate="visible"
                variants={fadeRight}
              >
                <div className="relative w-full max-w-sm">
                  {/* Main photo */}
                  <div className="w-full aspect-[3/4] rounded-[40px] overflow-hidden relative shadow-2xl border border-accent/20">
                    <Image
                      src={content.mainImage}
                      alt="Fiji Dental Care clinic environment"
                      fill
                      className="object-cover"
                      priority
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#1A120B]/40 via-transparent to-transparent" />
                  </div>
                  {/* Floating badge */}
                  <div className="absolute -bottom-5 -left-5 bg-[#FFF8F0] dark:bg-[#2D2118] border border-accent/30 rounded-2xl px-4 py-3 shadow-xl">
                    <p className="text-[10px] text-muted-foreground font-sans uppercase tracking-widest">Location</p>
                    <p className="text-sm font-bold text-foreground font-serif">Hosur, Tamil Nadu</p>
                  </div>
                </div>
              </motion.div>

            </div>
          </div>
        </section>

        {/* ─── Stats Row ─── */}
        <section className="border-b border-border/40 bg-[#2D2118] dark:bg-[#1A120B]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
            <div className="grid grid-cols-2 lg:grid-cols-4 divide-x divide-white/10">
              {stats.map((s, i) => (
                <motion.div
                  key={i}
                  className="px-6 md:px-10 py-4 text-center first:pl-0 last:pr-0"
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  variants={fadeIn}
                >
                  <div className="text-2xl md:text-4xl font-black text-accent font-serif">{s.value}</div>
                  <div className="text-xs md:text-sm font-bold text-[#FFF8F0] mt-1">{s.label}</div>
                  <div className="text-[10px] text-[#E7D8C9]/60 mt-0.5">{s.sub}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ─── 2. Our Story ─── */}
        <section className="py-16 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-b border-border/40">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-start">
            
            <motion.div
              className="lg:col-span-5 space-y-8"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={fadeLeft}
            >
              {/* Heading block */}
              <div className="space-y-5">
                <span className="text-[10px] font-bold tracking-widest text-accent uppercase bg-accent/10 px-3 py-1 rounded-full inline-block">
                  Our Story
                </span>
                <h2 className="text-4xl md:text-5xl font-extrabold text-foreground font-serif leading-tight">
                  Our Story
                </h2>
                <div className="w-12 h-1 bg-accent/40 rounded-full" />
                <p className="text-sm text-muted-foreground font-sans leading-relaxed">
                  A clinic born from a simple but urgent need — bringing specialist dental care to Hosur.
                </p>
              </div>

              {/* Info cards filling the space */}
              <div className="space-y-4">
                {[
                  {
                    label: "Founded In",
                    value: "Hosur, Tamil Nadu",
                    sub: "Serving the wider Chennai region",
                    num: "01"
                  },
                  {
                    label: "Led By",
                    value: "Dr. Ajila Theresita F",
                    sub: "MDS Prosthodontics · Dr. MGR University",
                    num: "02"
                  },
                  {
                    label: "Serves",
                    value: "All Ages",
                    sub: "From children to seniors, all under one roof",
                    num: "03"
                  }
                ].map((item, i) => (
                  <div
                    key={i}
                    className="group flex items-start gap-5 p-5 rounded-2xl border border-border bg-[#F8F3EB]/60 dark:bg-[#2D2118]/25 hover:border-accent/30 hover:bg-[#F8F3EB]/90 dark:hover:bg-[#2D2118]/40 transition-all duration-300"
                  >
                    <span className="text-3xl font-black text-accent/15 font-serif leading-none select-none shrink-0 group-hover:text-accent/25 transition-colors duration-300">
                      {item.num}
                    </span>
                    <div className="space-y-0.5">
                      <p className="text-[10px] font-bold text-accent uppercase tracking-widest">{item.label}</p>
                      <p className="text-sm font-bold text-foreground font-serif">{item.value}</p>
                      <p className="text-xs text-muted-foreground leading-relaxed">{item.sub}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
            
            <motion.div
              className="lg:col-span-7 space-y-8 text-muted-foreground text-sm md:text-[15px] leading-[1.85] font-sans lg:pt-20"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={fadeRight}
            >
              <p className="text-base md:text-lg text-foreground font-medium leading-relaxed">
                Fiji Dental Care was founded with a clear purpose — to bring specialist-level dental expertise to the people of Hosur, without requiring them to travel to bigger cities for advanced treatment.
              </p>
              <p>
                Too many patients in and around Hosur have had to make long trips to Chennai or Bangalore for procedures like dental implants, full-mouth rehabilitation, or complex prosthodontic work, simply because that level of expertise wasn't available locally. We set out to change that.
              </p>
              <p>
                Led by Dr. Ajila Theresita, a qualified Prosthodontist and Implantologist, Fiji Dental Care was built to combine advanced clinical skill with the warmth and accessibility of a neighborhood clinic. Every decision — from the equipment we chose, to the way we designed our consultation process, to the treatment plans we offer — was made with one question in mind: what would make this easier and better for the patient?
              </p>
              <div className="p-6 rounded-3xl bg-[#F8F3EB]/80 dark:bg-[#2D2118]/30 border border-accent/20 italic text-foreground/80 font-serif text-base leading-relaxed">
                "Today, Fiji Dental Care serves patients of all ages from Hosur and the wider Chennai region, offering everything from routine check-ups and paediatric care to advanced implant and cosmetic dentistry, all under one roof."
              </div>
            </motion.div>

          </div>
        </section>

        {/* ─── 3. Our Mission ─── */}

        <section className="py-16 sm:py-20 bg-[#F8F3EB]/40 dark:bg-[#2D2118]/10 border-b border-border/40 relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-start">
              
              <motion.div
                className="lg:col-span-4 space-y-6 lg:sticky lg:top-32"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-100px" }}
                variants={fadeLeft}
              >
                <span className="text-[10px] font-bold tracking-widest text-accent uppercase bg-accent/10 px-3 py-1 rounded-full inline-block">
                  Our Mission
                </span>
                <h2 className="text-4xl md:text-5xl font-extrabold text-foreground font-serif leading-tight">
                  Our Mission
                </h2>
                <div className="w-12 h-1 bg-accent/40 rounded-full" />
                <p className="text-sm md:text-base text-muted-foreground leading-relaxed font-sans">
                  To make specialist-quality dental care accessible, transparent, and comfortable for every patient — regardless of age, background, or how complex their dental needs may be.
                </p>
              </motion.div>

              <div className="lg:col-span-8 space-y-5 font-sans">
                <motion.p
                  className="text-sm font-bold text-foreground/70 uppercase tracking-widest pb-2"
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "-100px" }}
                  variants={fadeIn}
                >
                  We believe that:
                </motion.p>
                <div className="space-y-4">
                  {beliefs.map((belief, idx) => (
                    <motion.div
                      key={idx}
                      className="group p-6 rounded-2xl border border-border bg-[#FFF8F0]/90 dark:bg-[#2D2118]/30 flex items-start gap-5 shadow-sm hover:border-accent/30 hover:shadow-md transition-all duration-300"
                      initial="hidden"
                      whileInView="visible"
                      viewport={{ once: true, margin: "-80px" }}
                      variants={fadeIn}
                    >
                      <div className="w-9 h-9 rounded-xl bg-accent/10 border border-accent/25 flex items-center justify-center text-accent shrink-0 group-hover:bg-accent/20 transition-colors duration-300">
                        <Check className="w-4 h-4" />
                      </div>
                      <div>
                        <p className="text-sm text-foreground/90 font-medium leading-relaxed">{belief}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* ─── 4. Meet Our Specialist ─── */}
        <section className="py-16 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-b border-border/40">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-start">

            {/* Premium Doctor Profile Card */}
            <motion.div
              className="lg:col-span-5"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={fadeLeft}
            >
              <div className="relative rounded-[32px] overflow-hidden shadow-xl border border-accent/20">
                {/* Photo fills the card */}
                <div className="relative aspect-[3/4] w-full">
                  <Image
                    src="/images/dental_profile_aji.webp"
                    alt="Dr. Ajila Theresita MDS — Lead Dental Specialist at Fiji Dental Care"
                    fill
                    className="object-cover object-center"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1A120B]/80 via-transparent to-transparent" />
                </div>
                {/* Simple name overlay at bottom */}
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <span className="text-[9px] font-bold tracking-widest text-accent uppercase flex items-center gap-1.5 mb-1.5">
                    <Award className="w-3 h-3" /> Lead Dental Specialist
                  </span>
                  <h3 className="text-xl font-extrabold text-[#FFF8F0] font-serif leading-snug">
                    Dr. Ajila Theresita F
                  </h3>
                  <p className="text-xs text-[#E7D8C9]/70 font-sans mt-0.5">
                    MDS Prosthodontics · Dr. MGR University
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Specialist Details */}
            <motion.div
              className="lg:col-span-7 space-y-8 text-left lg:pt-8"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={fadeRight}
            >
              <div className="space-y-5">
                <span className="text-[10px] font-bold tracking-widest text-accent uppercase bg-accent/10 px-3 py-1 rounded-full inline-block">
                  Meet Our Specialist
                </span>
                <h2 className="text-4xl md:text-6xl font-extrabold text-foreground font-serif leading-[1.05]">
                  Led by a Specialist<br/>You Can Trust
                </h2>
                <div className="w-12 h-1 bg-accent/40 rounded-full" />
              </div>

              <div className="space-y-5 text-sm md:text-base text-muted-foreground leading-relaxed font-sans">
                <p>
                  Fiji Dental Care is headed by <strong className="text-foreground">Dr. Ajila Theresita, MDS</strong> — a Prosthodontist and Implantologist with specialized training in restorative and implant dentistry. Her focus areas include dental implants, crowns and bridges, dentures, full-mouth rehabilitation, and smile makeovers.
                </p>
                <p>
                  Dr. Ajila's approach centers on <strong className="text-foreground">precision, patient comfort, and long-term results</strong> — ensuring that every restoration doesn't just look natural, but functions well for years to come.
                </p>
                <p>
                  Patients often remark that Dr. Ajila takes the time to explain what she's doing and why — so nothing ever feels like a surprise. Her approach is unhurried, precise, and focused on what lasts, not just what looks good today.
                </p>
              </div>

              <div className="pt-2 font-sans">
                <Link href="/meet-the-doctor">
                  <Button variant="premium" className="bg-[#4A3428] text-[#FFF8F0] dark:bg-[#FFF8F0] dark:text-[#4A3428] border border-[#C9A66B]/30 hover:bg-[#6B4F3F] hover:text-white font-bold shadow-xl shadow-black/10 px-8 py-5 rounded-2xl btn-magnetic transition-all duration-300 flex items-center gap-2">
                    Read Dr. Ajila's Full Profile <ArrowRight className="w-4 h-4" />
                  </Button>
                </Link>
              </div>
            </motion.div>

          </div>
        </section>

        {/* ─── 5. Our Facility ─── */}
        <section className="py-16 sm:py-20 bg-[#F8F3EB]/40 dark:bg-[#2D2118]/10 border-b border-border/40 relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-start">
              
              <motion.div
                className="lg:col-span-4 space-y-6 lg:sticky lg:top-32"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-100px" }}
                variants={fadeLeft}
              >
                <span className="text-[10px] font-bold tracking-widest text-accent uppercase bg-accent/10 px-3 py-1 rounded-full inline-block">
                  Our Facility
                </span>
                <h2 className="text-4xl md:text-5xl font-extrabold text-foreground font-serif leading-tight">
                  A Modern, Comfortable Clinical Environment
                </h2>
                <div className="w-12 h-1 bg-accent/40 rounded-full" />
                <p className="text-sm md:text-base text-muted-foreground leading-relaxed font-sans">
                  Our clinic in Hosur is designed to feel calm and welcoming, not clinical and cold. We've invested in modern dental equipment and strict sterilization protocols so that every patient receives care in a safe, hygienic, and comfortable setting.
                </p>
              </motion.div>

              <div className="lg:col-span-8 space-y-6">
                {/* Clinic image strip */}
                <motion.div
                  className="grid grid-cols-2 gap-4 mb-6"
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "-100px" }}
                  variants={fadeRight}
                >
                  <div className="aspect-video rounded-3xl overflow-hidden relative shadow-md">
                    <Image src="/images/IMG-20260718-WA0021.jpg.jpeg" alt="Fiji Dental Care clinic interior" fill className="object-cover" />
                  </div>
                  <div className="aspect-video rounded-3xl overflow-hidden relative shadow-md">
                    <Image src="/images/IMG-20260718-WA0024.jpg.jpeg" alt="Fiji Dental Care treatment area" fill className="object-cover" />
                  </div>
                </motion.div>

                <motion.div
                  className="p-7 md:p-9 rounded-3xl border border-border bg-[#FFF8F0] dark:bg-[#2D2118]/30 shadow-sm space-y-5"
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "-100px" }}
                  variants={fadeIn}
                >
                  <h4 className="font-extrabold text-foreground font-serif text-sm tracking-wide uppercase text-accent">Facility Highlights</h4>
                  <ul className="space-y-4 font-sans">
                    {highlights.map((hl, i) => (
                      <li key={i} className="flex items-center gap-4 text-sm text-muted-foreground leading-relaxed group">
                        <div className="w-7 h-7 rounded-lg bg-accent/10 border border-accent/20 flex items-center justify-center shrink-0 group-hover:bg-accent/20 transition-colors duration-200">
                          <Check className="w-3.5 h-3.5 text-accent" />
                        </div>
                        <span>{hl}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </div>

            </div>
          </div>
        </section>

        {/* ─── 6. Why Patients Choose Us ─── */}
        <section className="py-16 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-b border-border/40">
          <motion.div
            className="text-center mb-16 space-y-4"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeIn}
          >
            <span className="text-[10px] font-bold tracking-widest text-accent uppercase">
              Differentiators
            </span>
            <h2 className="text-4xl md:text-5xl font-extrabold text-foreground font-serif leading-tight">
              Why Patients Choose Fiji Dental Care
            </h2>
            <div className="w-12 h-1 bg-accent/40 rounded-full mx-auto" />
          </motion.div>

          <div className="flex flex-wrap justify-center gap-6 max-w-6xl mx-auto">
            {differentiators.map((d, i) => {
              const Icon = d.icon;
              return (
                <motion.div
                  key={i}
                  className="group p-8 rounded-[28px] border border-border bg-[#F8F3EB]/50 dark:bg-[#2D2118]/25 space-y-4 hover:border-accent/30 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 shadow-sm w-full md:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]"
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "-80px" }}
                  variants={fadeIn}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-2xl bg-accent/10 border border-accent/25 flex items-center justify-center text-accent group-hover:bg-accent/20 transition-colors duration-300">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-[10px] font-bold text-accent/60 font-serif tracking-widest">0{i + 1}</span>
                  </div>
                  <h4 className="font-extrabold text-foreground font-serif text-base leading-snug">{d.title}</h4>
                  <p className="text-xs text-muted-foreground leading-relaxed">{d.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </section>

        {/* ─── 7. Our Values ─── */}
        <section className="py-16 sm:py-20 bg-[#F8F3EB]/40 dark:bg-[#2D2118]/10 border-b border-border/40 relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            
            <motion.div
              className="text-center mb-16 space-y-4"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={fadeIn}
            >
              <span className="text-[10px] font-bold tracking-widest text-accent uppercase">
                Our Values
              </span>
              <h2 className="text-4xl md:text-5xl font-extrabold text-foreground font-serif">
                What We Stand For
              </h2>
              <div className="w-12 h-1 bg-accent/40 rounded-full mx-auto" />
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 font-sans">
              {values.map((v, i) => (
                <motion.div
                  key={i}
                  className="group relative p-8 rounded-[28px] border border-border bg-[#FFF8F0] dark:bg-[#2D2118]/30 space-y-3 hover:border-accent/25 hover:shadow-md transition-all duration-300 shadow-sm overflow-hidden"
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "-80px" }}
                  variants={fadeIn}
                >
                  <div className="text-[60px] font-black text-accent/5 font-serif absolute -top-2 -right-2 leading-none select-none">
                    {v.num}
                  </div>
                  <h4 className="font-extrabold text-accent font-serif text-lg leading-snug">{v.title}</h4>
                  <p className="text-xs text-muted-foreground leading-relaxed relative z-10">{v.desc}</p>
                </motion.div>
              ))}
            </div>

          </div>
        </section>

        {/* ─── 8. Community Commitment ─── */}
        <section className="py-16 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-b border-border/40">
          <motion.div
            className="max-w-3xl mx-auto text-center space-y-6"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeIn}
          >
            <span className="text-[10px] font-bold tracking-widest text-accent uppercase bg-accent/15 px-3 py-1 rounded-full border border-accent/25 inline-block">
              Community
            </span>
            <h2 className="text-2xl md:text-3xl font-extrabold text-foreground font-serif leading-tight whitespace-nowrap">
              Caring for Hosur, One Smile at a Time
            </h2>
            <div className="w-12 h-1 bg-accent/40 rounded-full mx-auto" />
            <p className="text-sm md:text-base text-muted-foreground leading-relaxed font-sans">
              As a clinic rooted in this community, we're committed to more than just treating teeth — we want to raise awareness about preventive oral health, especially among children and families, and be a dental home that patients can rely on for years to come.
            </p>
          </motion.div>
        </section>

        {/* ─── 9. Closing CTA Banner ─── */}
        <section className="py-20 bg-[#2D2118] text-white border-t border-[#4A3428] relative overflow-hidden text-center">
          <div className="absolute inset-0 z-0">
            <Image
              src="/images/IMG-20260718-WA0019.jpg.jpeg"
              alt="Fiji Dental Care Interior"
              fill
              className="object-cover object-center opacity-40 brightness-50"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-[#2D2118]/70 via-[#2D2118]/50 to-[#1A120B]/80" />
          </div>
          
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-7">
            <h2 className="text-4xl md:text-5xl font-extrabold font-serif leading-tight">
              Experience Specialist<br/>Dental Care, Close to Home
            </h2>
            <p className="text-sm md:text-base text-[#E7D8C9]/80 max-w-xl mx-auto font-sans leading-relaxed">
              Book a consultation with Dr. Ajila Theresita and discover the Fiji Dental Care difference.
            </p>
            <div className="pt-2 font-sans flex flex-wrap justify-center items-center gap-4">
              <Link href="/appointment">
                <button className="bg-accent hover:bg-accent/90 text-[#1A120B] font-bold px-9 py-4 rounded-2xl text-sm transition-all duration-300 btn-magnetic shadow-lg shadow-accent/20">
                  Book an Appointment
                </button>
              </Link>
              <Link href="/meet-the-doctor">
                <button className="border-2 border-[#E7D8C9] text-[#E7D8C9] hover:bg-[#E7D8C9] hover:text-[#2D2118] font-bold px-9 py-4 rounded-2xl text-sm flex items-center gap-2 transition-all duration-300">
                  Meet Dr. Ajila <ArrowRight className="w-4 h-4" />
                </button>
              </Link>
            </div>
          </div>
        </section>

      </article>
    </>
  );
}
export const dynamic = 'force-static';
