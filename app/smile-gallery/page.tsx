"use client";

import React, { useState } from 'react';
import { BeforeAfterSlider } from '@/components/shared/before-after-slider';
import { JsonLd } from '@/components/shared/json-ld';
import { galleryCases } from '@/lib/db';
import { X, SlidersHorizontal, AlertCircle } from 'lucide-react';
import { CategoryIcon, galleryIcons } from '@/components/shared/gallery-icons';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import Image from 'next/image';
import { useCmsContent } from '@/hooks/use-cms-content';
import { galleryDefaults } from '@/lib/cms-schema';

export default function SmileGalleryPage() {
  const content = useCmsContent('gallery', galleryDefaults);
  const [selectedCaseIdx, setSelectedCaseIdx] = useState<number | null>(null);

  const breadcrumbData = {
    items: [
      { name: "Home", url: "https://fijidentalcare.in" },
      { name: "Smile Gallery", url: "https://fijidentalcare.in/smile-gallery" }
    ]
  };

  return (
    <>
      <JsonLd type="BreadcrumbList" data={breadcrumbData} />

      <article className="bg-[#3A2519] dark:bg-[#2B1A12] min-h-screen pt-12 sm:pt-16 md:pt-24 font-sans">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Header */}
          <div className="py-8 sm:py-12 text-center max-w-4xl mx-auto px-4 sm:px-6">
            <span className="text-[10px] font-bold tracking-widest text-accent uppercase bg-accent/15 px-3.5 py-1.5 rounded-full border border-accent/20 inline-block font-sans mb-4">
              {content.subtitle}
            </span>
            <h1 className="text-3xl sm:text-4xl md:text-6xl font-extrabold text-foreground font-serif leading-tight">
              {content.title}
            </h1>
            <p className="text-xs sm:text-sm md:text-base text-muted-foreground mt-4 leading-relaxed font-sans max-w-2xl mx-auto">
              {content.description}
            </p>
          </div>

        </div>
        <div className="tone-light border-t border-border/40 pt-14 pb-20 md:pt-20 md:pb-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Gallery Grid */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-6 sm:pb-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-8">
            {galleryCases.map((c, idx) => (
              <div 
                key={c.id} 
                className="group p-5 sm:p-6 rounded-3xl border border-border bg-[#4A3021]/70 dark:bg-[#2B1A12]/35 hover:border-accent/40 shadow-sm transition-all duration-300 flex flex-col justify-between cursor-pointer"
                onClick={() => setSelectedCaseIdx(idx)}
              >
                <div className="flex-1">
                  <span className="text-[9px] font-bold tracking-widest text-accent uppercase font-sans bg-accent/10 px-2.5 py-1 rounded w-fit mb-3 border border-accent/20 inline-flex items-center gap-1.5">
                    <CategoryIcon category={c.category} className="w-3.5 h-3.5" />
                    {c.category}
                  </span>
                  
                  <h3 className="text-lg sm:text-xl font-bold text-foreground font-serif mb-2 group-hover:text-accent transition-colors">
                    {c.title}
                  </h3>
                  
                  <p className="text-xs text-muted-foreground leading-relaxed font-sans mb-4 line-clamp-2">
                    {c.description}
                  </p>
                </div>

                <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-border shadow-inner bg-[#2B1A12]">
                  {/* Subtle hover prompt overlay */}
                  <div className="absolute inset-0 bg-[#2B1A12]/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10 flex items-center justify-center">
                    <span className="text-[11px] sm:text-xs font-bold text-white uppercase tracking-wider bg-accent/90 px-3 sm:px-4 py-1.5 sm:py-2 rounded-xl flex items-center gap-1.5 shadow-md">
                      <SlidersHorizontal className="w-3.5 h-3.5" />
                      View Interactive Slider
                    </span>
                  </div>

                  {/* Split preview: the photos are pre-aligned, so the left half
                      of "before" and right half of "after" meet seamlessly. */}
                  <Image
                    src={c.afterImage}
                    alt={`${c.title} — after treatment`}
                    fill
                    className="object-cover object-[center_62%]"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 380px"
                  />
                  <div className="absolute inset-0" style={{ clipPath: 'inset(0 50% 0 0)' }}>
                    <Image
                      src={c.beforeImage}
                      alt={`${c.title} — before treatment`}
                      fill
                      className="object-cover object-[center_62%]"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 380px"
                    />
                  </div>
                  <div className="absolute inset-y-0 left-1/2 w-px bg-[#FFF8ED]/80" />
                  <div className="absolute bottom-2 left-2 bg-[#2B1A12]/90 text-[#DCC7AC] px-2 py-0.5 rounded text-[8px] font-bold uppercase tracking-wider font-sans">
                    Before
                  </div>
                  <div className="absolute bottom-2 right-2 bg-accent/90 text-white px-2 py-0.5 rounded text-[8px] font-bold uppercase tracking-wider font-sans">
                    After
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-border/60 text-xs font-bold text-accent text-right">
                  Tap to view transformation →
                </div>
              </div>
            ))}
          </div>

        </section>

          {/* Clinical advisory */}
          <div className="mt-4 glass bg-[#4A3021]/50 dark:bg-[#2B1A12]/40 border border-accent/25 rounded-3xl p-6 max-w-3xl mx-auto flex gap-4 items-start font-sans">
            <AlertCircle className="w-6 h-6 text-accent shrink-0 mt-0.5" />
            <div className="space-y-1">
              <h5 className="font-bold text-foreground text-sm font-serif">Clinical Image Notice</h5>
              <p className="text-xs text-muted-foreground leading-relaxed">All images representing dental diagnostics and before/after treatments are for documentation purposes only. Individual results vary based on oral environment parameters and bone structures.</p>
            </div>
          </div>

        </div>
        </div>
          {/* Lightbox / Modal for active case interactive slider */}
          {selectedCaseIdx !== null && (
            <div className="fixed inset-0 z-50 bg-[#2B1A12]/90 backdrop-blur-xl flex items-center justify-center p-3 sm:p-6 md:p-10 animate-fade-in">
              <div 
                className="absolute inset-0 z-0" 
                onClick={() => setSelectedCaseIdx(null)} 
              />
              
              <div className="bg-[#3A2519] dark:bg-[#2B1A12] border border-accent/25 rounded-2xl sm:rounded-3xl p-4 sm:p-6 md:p-8 max-w-4xl w-full relative z-10 shadow-2xl flex flex-col md:flex-row gap-5 md:gap-8 items-center max-h-[92vh] overflow-y-auto">
                {/* Close Button */}
                <button
                  onClick={() => setSelectedCaseIdx(null)}
                  className="absolute top-3 right-3 sm:top-4 sm:right-4 p-2 rounded-xl bg-background/50 border border-border text-foreground hover:text-accent transition-colors cursor-pointer z-30"
                  aria-label="Close modal"
                >
                  <X className="w-4 h-4 sm:w-5 sm:h-5" />
                </button>

                {/* Left Side: Before-After interactive canvas */}
                <div className={`w-full ${(galleryCases[selectedCaseIdx].aspectRatio ?? 1) < 1 ? 'md:w-1/2' : 'md:w-3/5'}`}>
                  <BeforeAfterSlider
                    key={galleryCases[selectedCaseIdx].id}
                    beforeImage={galleryCases[selectedCaseIdx].beforeImage}
                    afterImage={galleryCases[selectedCaseIdx].afterImage}
                    aspectRatio={galleryCases[selectedCaseIdx].aspectRatio}
                    beforeLabel="Before"
                    afterLabel="After"
                  />
                </div>

                {/* Right Side: Case particulars */}
                <div className="w-full md:flex-1 space-y-3 sm:space-y-4 text-left">
                  <span className="text-[9px] font-bold tracking-widest text-accent uppercase bg-accent/15 px-3 py-1 rounded-full border border-accent/20 w-fit inline-flex items-center gap-1.5 font-sans">
                    <CategoryIcon category={galleryCases[selectedCaseIdx].category} className="w-3.5 h-3.5" />
                    {galleryCases[selectedCaseIdx].category}
                  </span>
                  
                  <h3 className="text-xl sm:text-2xl font-black text-foreground font-serif leading-tight">
                    {galleryCases[selectedCaseIdx].title}
                  </h3>
                  
                  <p className="text-xs text-muted-foreground leading-relaxed font-sans">
                    {galleryCases[selectedCaseIdx].description}
                  </p>

                  <ul className="pt-3 border-t border-border/80 space-y-2.5 text-xs font-semibold text-foreground font-sans">
                    {galleryCases[selectedCaseIdx].highlights?.map(({ icon, text }) => {
                      const Icon = galleryIcons[icon];
                      return (
                        <li key={text} className="flex gap-2.5 items-center">
                          <span className="w-7 h-7 rounded-lg bg-accent/10 border border-accent/20 flex items-center justify-center shrink-0">
                            <Icon className="w-4 h-4 text-accent" />
                          </span>
                          <span>{text}</span>
                        </li>
                      );
                    })}
                  </ul>

                  <div className="pt-4">
                    <Link href="/appointment" onClick={() => setSelectedCaseIdx(null)} className="w-full">
                      <Button className="w-full bg-accent text-primary-foreground font-bold btn-magnetic text-xs sm:text-sm py-2.5 sm:py-3" size="lg">
                        Request Smile Consultation
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          )}
      </article>
    </>
  );
}
