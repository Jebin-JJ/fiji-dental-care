"use client";

import React, { useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { services } from '@/lib/db';
import { JsonLd } from '@/components/shared/json-ld';
import * as Icons from 'lucide-react';
import { Button } from '@/components/ui/button';
import { motion, useScroll } from 'framer-motion';

export default function ServicesPage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const breadcrumbData = {
    items: [
      { name: "Home", url: "https://fijidentalcare.in" },
      { name: "Services", url: "https://fijidentalcare.in/services" }
    ]
  };

  const localBusinessSchema = {
    name: "Fiji Dental Care Services",
    description: "Fiji Dental Care is Hosur's premium dental office, offering specialist-led general dentistry, implants, endodontics, prosthodontics and pediatric programs.",
    url: "https://fijidentalcare.in/services",
    telephone: "+91 94421 57174"
  };



  return (
    <>
      <JsonLd type="BreadcrumbList" data={breadcrumbData} />
      <JsonLd type="LocalBusiness" data={localBusinessSchema} />

      {/* Scroll Progress Indicator */}
      <motion.div 
        className="fixed top-0 left-0 right-0 h-[3px] bg-accent z-50 origin-left"
        style={{ scaleX: scrollYProgress }}
      />

      <article ref={containerRef} className="bg-[#FFF8F0] dark:bg-[#1A120B] min-h-screen py-20 md:py-32 font-sans text-foreground relative overflow-hidden">
        
        {/* Soft Background Gradients */}
        <div className="absolute top-[-10%] left-[-20%] w-[60%] aspect-square rounded-full bg-[radial-gradient(ellipse_at_center,rgba(201,166,107,0.08),transparent_60%)] pointer-events-none" />
        <div className="absolute bottom-[20%] right-[-25%] w-[70%] aspect-square rounded-full bg-[radial-gradient(ellipse_at_center,rgba(74,52,40,0.06),transparent_65%)] pointer-events-none" />

        {/* Hero Banner Section */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-20 md:mb-28 relative z-10">
          <motion.div 
            className="space-y-8 max-w-5xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <span className="text-[10px] font-bold tracking-[0.25em] text-accent uppercase bg-accent/15 px-4 py-1.5 rounded-full border border-accent/20 inline-block font-sans">
              Services Portfolio
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-7xl font-extrabold tracking-tight text-foreground font-serif leading-tight">
              Comprehensive, Specialist-Led <br className="hidden md:inline" /> Dental Care for Every Age and Need
            </h1>
            <p className="text-sm md:text-base text-muted-foreground leading-relaxed max-w-3xl mx-auto font-sans">
              At Fiji Dental Care, we offer a complete range of dental treatments — from routine check-ups to advanced implant and prosthodontic procedures — all delivered with the precision of specialist care and the comfort of a patient-first approach. Explore our services below, or book a consultation to discuss what's right for you.
            </p>
            <div className="pt-4">
              <Link href="/appointment">
                <Button variant="premium" className="bg-[#4A3428] text-[#FFF8F0] dark:bg-[#FFF8F0] dark:text-[#4A3428] border border-[#C9A66B]/30 hover:bg-[#6B4F3F] hover:text-white font-bold shadow-xl shadow-black/10 px-10 py-7 rounded-2xl btn-magnetic transition-all duration-300">
                  Book a Consultation
                </Button>
              </Link>
            </div>
          </motion.div>
        </section>

        {/* Alternating Editorial Catalog List */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-24 md:space-y-32">
          {services.map((service, idx) => {
            const IconComponent = (Icons as any)[service.icon] || Icons.Activity;
            const isEven = idx % 2 === 0;

            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className={`grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center pb-20 md:pb-24 border-b border-accent/15 last:border-b-0`}
              >
                {/* Details Column */}
                <div className={`lg:col-span-5 space-y-6 text-left order-2 ${isEven ? 'lg:order-1' : 'lg:order-2 lg:col-start-8'}`}>
                  
                  {/* Category Card Header */}
                  <div className="flex items-center gap-3">
                    <span className="text-4xl md:text-5xl font-serif italic text-accent/30 font-extrabold tracking-tighter">
                      0{idx + 1}
                    </span>
                    <span className="text-[10px] font-bold tracking-[0.2em] text-accent uppercase font-sans">
                      Specialist Program
                    </span>
                  </div>

                  <h3 className="text-3xl md:text-4xl font-extrabold text-foreground font-serif leading-tight">
                    {service.title}
                  </h3>

                  <p className="text-sm md:text-base text-muted-foreground leading-relaxed font-sans">
                    {service.overview}
                  </p>

                  {/* Highlights Bullet List */}
                  <div className="space-y-3 pt-2">
                    <span className="text-[10px] font-bold tracking-[0.1em] text-foreground/50 uppercase font-sans">
                      What We Offer
                    </span>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5 text-xs text-muted-foreground font-sans">
                      {service.whatWeOffer.slice(0, 4).map((offering, oIdx) => (
                        <li key={oIdx} className="flex gap-2 items-start">
                          <span className="w-1.5 h-1.5 rounded-full bg-accent mt-1.5 shrink-0" />
                          <span>{offering}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Program CTA Button */}
                  <div className="pt-6">
                    <Link href={`/services/${service.slug}`}>
                      <Button variant="premium" className="bg-[#4A3428] text-[#FFF8F0] dark:bg-[#FFF8F0] dark:text-[#4A3428] border border-[#C9A66B]/30 hover:bg-[#6B4F3F] hover:text-white font-bold rounded-2xl px-8 py-5 text-xs tracking-wider uppercase flex items-center gap-2 btn-magnetic">
                        View Program Details <Icons.ArrowRight className="w-4 h-4" />
                      </Button>
                    </Link>
                  </div>

                </div>

                {/* Asymmetric Image Box Column */}
                <div className={`lg:col-span-7 order-1 ${isEven ? 'lg:order-2 lg:col-start-6' : 'lg:order-1'}`}>
                  <div className="group relative h-[300px] sm:h-[380px] md:h-[430px] rounded-[48px] rounded-br-none overflow-hidden shadow-2xl border border-border/40 bg-gradient-to-br from-[#4A3428]/5 to-[#6B4F3F]/15">
                    
                    {/* SVG Frame Overlay Corner Glow */}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#4A3428]/35 via-transparent to-transparent opacity-60 z-10 transition-opacity group-hover:opacity-40 duration-500" />
                    
                    <Image 
                      src={service.image} 
                      alt={service.title}
                      fill
                      sizes="(max-w-1024px) 100vw, 700px"
                      className="object-cover object-bottom transition-transform duration-1000 group-hover:scale-105"
                      priority={idx === 0}
                    />

                    {/* Floating Lucide Badge */}
                    <div className="absolute bottom-6 left-6 w-12 h-12 rounded-2xl bg-[#FFF8F0]/95 dark:bg-[#1A120B]/95 border border-accent/25 flex items-center justify-center text-accent shadow-xl z-20">
                      <IconComponent className="w-5.5 h-5.5" />
                    </div>

                    {/* Interactive Frame Gold Border */}
                    <div className="absolute inset-4 rounded-[36px] rounded-br-none border border-white/10 group-hover:border-accent/30 transition-colors duration-500 z-20 pointer-events-none" />

                  </div>
                </div>

              </motion.div>
            );
          })}
        </section>

      </article>
    </>
  );
}
export const dynamic = 'force-static';
