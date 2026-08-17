"use client";

import React from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Sparkles, ArrowRight, ShieldCheck, Heart } from 'lucide-react';

export function MembershipTeaser() {
  return (
    <section className="py-20 md:py-28 bg-[#FFF8F0] dark:bg-[#1A120B] relative overflow-hidden border-t border-border">
      {/* Glow shapes */}
      <div className="absolute top-1/2 left-10 w-96 h-96 bg-accent/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Luxury Glass Block */}
        <div className="glass bg-[#F8F3EB]/50 dark:bg-[#2D2118]/30 rounded-3xl p-8 md:p-12 border border-accent/25 shadow-xl relative overflow-hidden text-center max-w-4xl mx-auto">
          {/* Subtle decoration elements */}
          <div className="absolute top-0 right-0 w-24 h-24 bg-accent/10 rounded-full blur-xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-24 h-24 bg-accent/5 rounded-full blur-xl pointer-events-none" />
          
          <div className="max-w-2xl mx-auto space-y-6">
            <span className="text-[10px] font-bold tracking-widest text-accent uppercase bg-accent/15 px-3.5 py-1.5 rounded-full inline-block border border-accent/20 font-sans">
              Financial Flexibility
            </span>

            <h2 className="text-3xl md:text-5xl font-extrabold text-foreground font-serif leading-tight">
              Quality Dental Care, <br />
              <span className="text-accent">Made Affordable</span>
            </h2>

            <p className="text-sm md:text-base text-muted-foreground leading-relaxed font-sans">
              We believe financial worries should never stand between your family and excellent oral health. Fiji Dental Care offers flexible membership plans for individuals, families, and seniors, along with easy installment options — so quality specialist dental care is always within reach.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-lg mx-auto pt-4 text-left font-sans">
              <div className="flex gap-2 text-xs font-semibold text-foreground/80">
                <ShieldCheck className="w-5 h-5 text-accent shrink-0" />
                <span>Zero interest payment plans</span>
              </div>
              <div className="flex gap-2 text-xs font-semibold text-foreground/80">
                <ShieldCheck className="w-5 h-5 text-accent shrink-0" />
                <span>Up to 20% off on standard cleanings</span>
              </div>
            </div>

            <div className="pt-6 font-sans">
              <Link href="/membership-plans">
                <Button variant="premium" className="bg-accent text-primary-foreground font-bold btn-magnetic shadow-lg shadow-accent/20 px-8 py-6 rounded-2xl flex items-center gap-2 mx-auto">
                  <span>Explore Membership Plans</span>
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
export default MembershipTeaser;
