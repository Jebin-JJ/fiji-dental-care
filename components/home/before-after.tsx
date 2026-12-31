"use client";

import React, { useState } from 'react';
import { SectionHeader } from '@/components/shared/section-header';
import { BeforeAfterSlider } from '@/components/shared/before-after-slider';
import { ArrowRight } from 'lucide-react';
import { CategoryIcon, galleryIcons } from '@/components/shared/gallery-icons';
import Link from 'next/link';
import { galleryCases } from '@/lib/db';

export function BeforeAfter() {
  const [activeCaseIdx, setActiveCaseIdx] = useState(0);
  const activeCase = galleryCases[activeCaseIdx] || galleryCases[0];

  return (
    <section className="py-20 md:py-28 bg-[#2B1A12]/60 dark:bg-[#2B1A12]/20 border-t border-border relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-accent/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <SectionHeader
          title="Real Smiles, Real Transformations"
          subtitle="Smile Gallery"
          description="See the difference specialist care can make. Browse our gallery of smile transformations achieved through implants, cosmetic treatments, and full-mouth restorations."
          align="center"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          
          {/* Case Picker & Details */}
          <div className="lg:col-span-5 space-y-6">
            <div className="flex flex-wrap gap-2">
              {galleryCases.map((c, idx) => (
                <button
                  key={c.id}
                  onClick={() => setActiveCaseIdx(idx)}
                  className={`px-4 py-2 text-xs font-bold rounded-full border transition-all duration-200 cursor-pointer font-sans ${
                    activeCaseIdx === idx
                      ? 'bg-accent border-accent text-primary-foreground shadow-md shadow-accent/15'
                      : 'bg-background border-border text-muted-foreground hover:bg-secondary/15'
                  }`}
                >
                  Case 0{idx + 1}
                </button>
              ))}
            </div>

            <div className="space-y-4">
              <span className="text-[10px] font-bold tracking-widest text-accent uppercase font-sans bg-accent/10 px-2 py-0.5 rounded border border-accent/25 w-fit inline-flex items-center gap-1.5">
                <CategoryIcon category={activeCase.category} className="w-3.5 h-3.5" />
                {activeCase.category}
              </span>
              
              <h3 className="text-2xl font-black text-foreground font-serif">
                {activeCase.title}
              </h3>
              
              <p className="text-muted-foreground leading-relaxed text-sm font-sans">
                {activeCase.description}
              </p>

              <div className="space-y-3 pt-2">
                {activeCase.highlights?.map(({ icon, text }) => {
                  const Icon = galleryIcons[icon];
                  return (
                    <div key={text} className="flex items-center gap-2.5 text-xs font-semibold text-foreground font-sans">
                      <Icon className="w-4 h-4 text-accent shrink-0" />
                      <span>{text}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="pt-4 font-sans">
              <Link href="/smile-gallery">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-accent hover:underline cursor-pointer">
                  <span>Explore Full Smile Gallery</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </Link>
            </div>
          </div>

          {/* Interactive Slider Display */}
          <div className="lg:col-span-7">
            <BeforeAfterSlider
              key={activeCase.id}
              beforeImage={activeCase.beforeImage}
              afterImage={activeCase.afterImage}
              aspectRatio={activeCase.aspectRatio}
              beforeLabel="Before"
              afterLabel="After"
            />
          </div>

        </div>

      </div>
    </section>
  );
}
export default BeforeAfter;
