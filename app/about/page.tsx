"use client";

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { JsonLd } from '@/components/shared/json-ld';
import { Check } from 'lucide-react';
import { motion } from 'framer-motion';
import { useCmsContent } from '@/hooks/use-cms-content';

const fallbackAbout = {
  title: 'About Fiji Dental Care',
  subtitle: 'Specialist Dental Care, Rooted in Hosur',
  introduction: 'At Fiji Dental Care, we believe a healthy, confident smile shouldn\'t require compromise — not on quality, not on comfort, and not on trust. Located in Hosur, our clinic was built around a simple idea: that specialist-level dental expertise and genuine, patient-first care can exist in the same place.',
  mission: 'At the heart of it, Fiji Dental Care exists to make excellent dentistry accessible, understandable, and comfortable — for every member of your family, at every stage of life.',
  vision: 'To establish Hosur\'s leading prosthodontic and implant center, providing world-class specialist treatments locally so patients never have to travel for precision oral care.',
  mainImage: '/images/IMG-20260718-WA0012.jpg.jpeg'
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
      desc: "Advanced prosthodontic and implant care without the need to travel out of Hosur."
    },
    {
      title: "Transparent, Patient-First Communication",
      desc: "Clear explanations of diagnosis, treatment options, and costs before you decide."
    },
    {
      title: "Comprehensive Care for the Whole Family",
      desc: "From paediatric dentistry to senior care, all in one clinic."
    },
    {
      title: "Modern Standards of Hygiene & Safety",
      desc: "Rigorous sterilization protocols at every step."
    },
    {
      title: "Flexible & Affordable Plans",
      desc: "Membership plans and payment options designed to make ongoing care easier to manage."
    }
  ];

  const values = [
    {
      title: "Integrity",
      desc: "Honest diagnosis and treatment recommendations, always in the patient's best interest."
    },
    {
      title: "Precision",
      desc: "Specialist-level attention to detail in every procedure, from a simple filling to a full-mouth implant case."
    },
    {
      title: "Compassion",
      desc: "Gentle, patience-first care for anxious patients, children, and seniors alike."
    },
    {
      title: "Accessibility",
      desc: "Making advanced dental care available and affordable, close to home."
    }
  ];

  const fadeInVariants = {
    hidden: { opacity: 0, y: 35 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { type: 'spring' as const, stiffness: 75, damping: 15 } 
    }
  };

  return (
    <>
      <JsonLd type="BreadcrumbList" data={breadcrumbData} />

      <article className="bg-[#FFF8F0] dark:bg-[#1A120B] min-h-screen font-sans text-foreground overflow-hidden relative">
        
        {/* Soft Background Gradients */}
        <div className="absolute top-[5%] left-[-15%] w-[50%] aspect-square rounded-full bg-[radial-gradient(ellipse_at_center,rgba(201,166,107,0.06),transparent_60%)] pointer-events-none" />
        <div className="absolute top-[50%] right-[-20%] w-[60%] aspect-square rounded-full bg-[radial-gradient(ellipse_at_center,rgba(74,52,40,0.05),transparent_60%)] pointer-events-none" />

        {/* 1. Page Header / Banner */}
        <section className="py-20 md:py-32 bg-[#F8F3EB]/55 dark:bg-[#2D2118]/15 border-b border-border relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              
              <div className="lg:col-span-7 space-y-6 text-left">
                <span className="text-[10px] font-bold tracking-widest text-accent uppercase bg-accent/15 px-3.5 py-1.5 rounded-full border border-accent/20 inline-block">
                  Fiji Dental Care
                </span>
                <h1 className="text-4xl md:text-6xl font-extrabold text-foreground font-serif leading-tight tracking-tight">
                  {content.title}
                </h1>
                <p className="text-base md:text-xl text-[#6B4F3F] dark:text-[#E7D8C9] font-serif italic">
                  {content.subtitle}
                </p>
              </div>

              {/* Suggested Visual: Reception or exterior photo */}
              <div className="lg:col-span-5 flex justify-center">
                <div className="w-full max-w-md aspect-[4/3] rounded-3xl overflow-hidden relative shadow-2xl border border-accent/25 bg-[#F8F3EB] p-[1.5px]">
                  <div className="absolute inset-0 w-full h-full rounded-[23px] overflow-hidden">
                    <Image 
                      src={content.mainImage} 
                      alt="Fiji Dental Care reception environment" 
                      fill
                      className="object-cover"
                      priority
                    />
                  </div>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* 2. Our Story */}
        <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-b border-border/40">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            
            <motion.div 
              className="lg:col-span-5 space-y-4"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={fadeInVariants}
            >
              <span className="text-[10px] font-bold tracking-widest text-accent uppercase bg-accent/10 px-3 py-1 rounded-full inline-block">
                Our Story
              </span>
              <h2 className="text-3xl md:text-5xl font-extrabold text-foreground font-serif leading-tight">
                Our Story
              </h2>
            </motion.div>
            
            <motion.div 
              className="lg:col-span-7 space-y-6 text-muted-foreground text-sm md:text-base leading-relaxed font-sans"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={fadeInVariants}
            >
              <p>
                Fiji Dental Care was founded with a clear purpose — to bring specialist-level dental expertise to the people of Hosur, without requiring them to travel to bigger cities for advanced treatment.
              </p>
              <p>
                Too many patients in and around Hosur have had to make long trips to Chennai or Bangalore for procedures like dental implants, full-mouth rehabilitation, or complex prosthodontic work, simply because that level of expertise wasn't available locally. We set out to change that.
              </p>
              <p>
                Led by Dr. Ajila Theresita, a qualified Prosthodontist and Implantologist, Fiji Dental Care was built to combine advanced clinical skill with the warmth and accessibility of a neighborhood clinic. Every decision — from the equipment we chose, to the way we designed our consultation process, to the treatment plans we offer — was made with one question in mind: what would make this easier and better for the patient?
              </p>
              <p>
                Today, Fiji Dental Care serves patients of all ages from Hosur and the wider Chennai region, offering everything from routine check-ups and paediatric care to advanced implant and cosmetic dentistry, all under one roof.
              </p>
            </motion.div>

          </div>
        </section>

        {/* 3. Our Mission */}
        <section className="py-20 bg-[#F8F3EB]/40 dark:bg-[#2D2118]/10 border-b border-border/40 relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
              
              <motion.div 
                className="lg:col-span-5 space-y-6"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-100px" }}
                variants={fadeInVariants}
              >
                <span className="text-[10px] font-bold tracking-widest text-accent uppercase bg-accent/10 px-3 py-1 rounded-full inline-block">
                  Our Mission
                </span>
                <h2 className="text-3xl md:text-5xl font-extrabold text-foreground font-serif leading-tight">
                  Our Mission
                </h2>
                <p className="text-muted-foreground text-sm md:text-base leading-relaxed font-sans">
                  To make specialist-quality dental care accessible, transparent, and comfortable for every patient — regardless of age, background, or how complex their dental needs may be.
                </p>
              </motion.div>

              <div className="lg:col-span-7 space-y-6">
                <motion.p 
                  className="text-sm font-bold text-foreground/80 font-serif"
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "-100px" }}
                  variants={fadeInVariants}
                >
                  We believe that:
                </motion.p>
                <div className="space-y-4 font-sans">
                  {beliefs.map((belief, idx) => (
                    <motion.div 
                      key={idx}
                      className="p-5 rounded-2xl border border-border bg-background/60 dark:bg-[#2D2118]/25 flex items-start gap-4 shadow-sm hover:border-accent/20 transition-all duration-300"
                      initial="hidden"
                      whileInView="visible"
                      viewport={{ once: true, margin: "-100px" }}
                      variants={fadeInVariants}
                    >
                      <div className="w-7 h-7 rounded-lg bg-accent/10 border border-accent/25 flex items-center justify-center text-accent shrink-0">
                        <Check className="w-4 h-4" />
                      </div>
                      <p className="text-xs md:text-sm text-foreground/90 font-medium leading-relaxed pt-0.5">{belief}</p>
                    </motion.div>
                  ))}
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* 4. Meet Our Specialist */}
        <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-b border-border/40">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            
            {/* Visual: Specialist profile photo */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="w-full max-w-md aspect-[4/5] rounded-3xl overflow-hidden relative shadow-2xl border border-accent/25 bg-[#F8F3EB] p-[1.5px]">
                <div className="absolute inset-0 w-full h-full rounded-[23px] overflow-hidden">
                  <Image 
                    src="/images/doctor profile.png" 
                    alt="Dr. Ajila Theresita MDS" 
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />
                </div>
              </div>
            </div>

            {/* Specialist Details */}
            <motion.div 
              className="lg:col-span-7 space-y-6 text-left"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={fadeInVariants}
            >
              <span className="text-[10px] font-bold tracking-widest text-accent uppercase bg-accent/10 px-3 py-1 rounded-full inline-block">
                Meet Our Specialist
              </span>
              <h2 className="text-3xl md:text-5xl font-extrabold text-foreground font-serif leading-tight">
                Led by a Specialist You Can Trust
              </h2>
              <p className="text-sm md:text-base text-muted-foreground leading-relaxed font-sans">
                Fiji Dental Care is headed by Dr. Ajila Theresita, MDS — a Prosthodontist and Implantologist with specialized training in restorative and implant dentistry. Her focus areas include dental implants, crowns and bridges, dentures, full-mouth rehabilitation, and smile makeovers.
              </p>
              <p className="text-sm md:text-base text-muted-foreground leading-relaxed font-sans">
                Dr. Ajila's approach centers on precision, patient comfort, and long-term results — ensuring that every restoration doesn't just look natural, but functions well for years to come.
              </p>
              <div className="pt-2 font-sans">
                <Link href="/meet-the-doctor">
                  <Button variant="premium" className="bg-[#4A3428] text-[#FFF8F0] dark:bg-[#FFF8F0] dark:text-[#4A3428] border border-[#C9A66B]/30 hover:bg-[#6B4F3F] hover:text-white font-bold shadow-xl shadow-black/10 px-8 py-5.5 rounded-2xl btn-magnetic transition-all duration-300">
                    Read Dr. Ajila's Full Profile →
                  </Button>
                </Link>
              </div>
            </motion.div>

          </div>
        </section>

        {/* 5. Our Facility */}
        <section className="py-20 bg-[#F8F3EB]/40 dark:bg-[#2D2118]/10 border-b border-border/40 relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
              
              <motion.div 
                className="lg:col-span-5 space-y-6"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-100px" }}
                variants={fadeInVariants}
              >
                <span className="text-[10px] font-bold tracking-widest text-accent uppercase bg-accent/10 px-3 py-1 rounded-full inline-block">
                  Our Facility
                </span>
                <h2 className="text-3xl md:text-5xl font-extrabold text-foreground font-serif leading-tight">
                  A Modern, Comfortable Clinical Environment
                </h2>
                <p className="text-sm md:text-base text-muted-foreground leading-relaxed font-sans">
                  Our clinic in Hosur is designed to feel calm and welcoming, not clinical and cold. We've invested in modern dental equipment and strict sterilization protocols so that every patient — from a first-time child visitor to an adult undergoing implant surgery — receives care in a safe, hygienic, and comfortable setting.
                </p>
              </motion.div>

              <div className="lg:col-span-7 space-y-4">
                <motion.div 
                  className="p-6 md:p-8 rounded-3xl border border-border bg-[#FFF8F0] dark:bg-[#2D2118]/30 shadow-sm space-y-4"
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "-100px" }}
                  variants={fadeInVariants}
                >
                  <h4 className="font-extrabold text-foreground font-serif text-sm">Facility highlights:</h4>
                  <ul className="space-y-3 font-sans">
                    {highlights.map((hl, i) => (
                      <li key={i} className="flex items-center gap-3 text-xs md:text-sm text-muted-foreground leading-relaxed">
                        <span className="w-1.5 h-1.5 rounded-full bg-accent shrink-0" />
                        <span>{hl}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </div>

            </div>
          </div>
        </section>

        {/* 6. What Makes Us Different */}
        <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-b border-border/40">
          <div className="text-center mb-16 space-y-3">
            <span className="text-[10px] font-bold tracking-widest text-accent uppercase">
              Differentiators
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-foreground font-serif">
              Why Patients Choose Fiji Dental Care
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {differentiators.map((d, i) => (
              <motion.div 
                key={i} 
                className="p-6 rounded-3xl border border-border bg-[#F8F3EB]/40 dark:bg-[#2D2118]/25 space-y-3 hover:border-accent/30 transition-all duration-300 shadow-sm"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-100px" }}
                variants={fadeInVariants}
              >
                <div className="w-8 h-8 rounded-xl bg-accent/10 border border-accent/25 flex items-center justify-center text-accent text-xs font-bold font-serif">
                  0{i + 1}
                </div>
                <h4 className="font-extrabold text-foreground font-serif text-sm leading-tight">{d.title}</h4>
                <p className="text-xs text-muted-foreground leading-relaxed">{d.desc}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* 7. Our Values */}
        <section className="py-20 bg-[#F8F3EB]/40 dark:bg-[#2D2118]/10 border-b border-border/40 relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            
            <div className="text-center mb-16 space-y-3">
              <span className="text-[10px] font-bold tracking-widest text-accent uppercase">
                Our Values
              </span>
              <h2 className="text-3xl md:text-4xl font-extrabold text-foreground font-serif">
                What We Stand For
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 font-sans">
              {values.map((v, i) => (
                <motion.div 
                  key={i} 
                  className="p-6 rounded-3xl border border-border bg-[#FFF8F0] dark:bg-[#2D2118]/30 space-y-2 hover:border-accent/20 transition-all duration-300 shadow-sm"
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "-100px" }}
                  variants={fadeInVariants}
                >
                  <h4 className="font-extrabold text-accent font-serif text-sm">{v.title}</h4>
                  <p className="text-xs text-muted-foreground leading-relaxed">{v.desc}</p>
                </motion.div>
              ))}
            </div>

          </div>
        </section>

        {/* 8. Community Commitment */}
        <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="max-w-3xl mx-auto text-center space-y-6"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInVariants}
          >
            <span className="text-[10px] font-bold tracking-widest text-accent uppercase bg-accent/15 px-3 py-1 rounded-full border border-accent/25 inline-block">
              Community
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-foreground font-serif leading-tight">
              Caring for Hosur, One Smile at a Time
            </h2>
            <p className="text-sm md:text-base text-muted-foreground leading-relaxed font-sans">
              As a clinic rooted in this community, we're committed to more than just treating teeth — we want to raise awareness about preventive oral health, especially among children and families, and be a dental home that patients can rely on for years to come.
            </p>
          </motion.div>
        </section>

        {/* 9. Closing CTA Banner */}
        <section className="py-20 bg-[#2D2118] text-white border-t border-[#4A3428] relative overflow-hidden text-center">
          <div className="absolute inset-0 bg-[radial-gradient(rgba(201,166,107,0.06)_1px,transparent_1px)] bg-[size:2rem_2rem] pointer-events-none" />
          
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-6">
            <h2 className="text-3xl md:text-5xl font-extrabold font-serif leading-tight">
              Experience Specialist Dental Care, Close to Home
            </h2>
            <p className="text-sm md:text-base text-[#E7D8C9]/70 max-w-xl mx-auto font-sans leading-relaxed">
              Book a consultation with Dr. Ajila Theresita and discover the Fiji Dental Care difference.
            </p>
            <div className="pt-4 font-sans">
              <Link href="/appointment">
                <Button className="bg-accent text-primary-foreground font-bold btn-magnetic shadow-lg shadow-accent/20 px-8 py-6 rounded-2xl">
                  Book an Appointment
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
