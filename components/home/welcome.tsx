"use client";

import React from 'react';
import { SectionHeader } from '@/components/shared/section-header';
import { Card, CardContent } from '@/components/ui/card';
import { Sparkles, Shield, Heart } from 'lucide-react';

export function Welcome() {
  const highlights = [
    {
      icon: Sparkles,
      title: 'Specialist-Led Care',
      desc: 'Headed by a qualified Prosthodontist & Implantologist, bringing advanced-level expertise close to home.'
    },
    {
      icon: Shield,
      title: 'Modern Facility',
      desc: 'State-of-the-art equipment, strict sterilization protocols, and a clean, calming clinical environment.'
    },
    {
      icon: Heart,
      title: 'Family Friendly',
      desc: 'Comprehensive, compassionate care for children, adults, and seniors alike, with flexible plans to fit every family.'
    }
  ];

  return (
    <section className="py-20 md:py-28 bg-[#FFF8F0] dark:bg-[#1A120B] relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-accent/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start mb-20">
          {/* Headline Column */}
          <div className="lg:col-span-5 space-y-6">
            <span className="text-[10px] font-bold tracking-widest text-accent uppercase bg-accent/10 px-3.5 py-1.5 rounded-full inline-block font-sans">
              Welcome to Fiji Dental Care
            </span>
            <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-foreground font-serif leading-tight">
              Where Specialist Skill Meets Personal Warmth.
            </h2>
            <p className="text-muted-foreground leading-relaxed text-sm md:text-base font-sans">
              Too often, patients feel they have to choose between a "friendly neighborhood dentist" and a "specialist clinic." At Fiji Dental Care, you get both.
            </p>
          </div>

          {/* Description Column */}
          <div className="lg:col-span-7 space-y-6 text-muted-foreground text-sm md:text-base leading-relaxed font-sans pt-2">
            <p>
              At Fiji Dental Care, we believe a healthy, confident smile shouldn't require compromise — not on quality, not on comfort, and not on trust. Located in Hosur, our clinic was built around a simple idea: that specialist-level dental expertise and genuine, patient-first care can exist in the same place.
            </p>
            <p>
              Our practice is led by a qualified Prosthodontist and Implantologist, which means the same level of precision you'd expect from a specialist center in a major city is available right here in Hosur — without the need to travel to Chennai or Bangalore for advanced procedures like dental implants, crowns, bridges, or full-mouth rehabilitation.
            </p>
            <p>
              We've designed every part of the patient journey with care. From the moment you walk in, our reception and clinical teams are focused on making you feel informed and at ease — not rushed, not talked over, and never left guessing about your treatment or its cost. Every treatment plan begins with a thorough consultation, a clear explanation of your options, and transparent pricing before any procedure begins.
            </p>
            <p>
              Our clinic is equipped with modern dental technology and follows strict sterilization and infection-control protocols, so you can be confident that hygiene and safety are never an afterthought. Whether you're bringing your child in for their very first dental visit, seeking a smile makeover ahead of a big event, or need a same-day emergency consultation, our team adapts to your needs — not the other way around.
            </p>
            <p>
              We also understand that dental care is an ongoing relationship, not a one-time visit. That's why we offer flexible membership plans and payment options for individuals, families, and seniors, making preventive care and long-term treatment easier to plan for and stick with.
            </p>
            <p className="font-bold text-foreground font-serif text-lg italic">
              At the heart of it, Fiji Dental Care exists to make excellent dentistry accessible, understandable, and comfortable — for every member of your family, at every stage of life.
            </p>
          </div>
        </div>

        {/* Highlights Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {highlights.map((h, idx) => {
            const Icon = h.icon;
            return (
              <Card 
                key={idx} 
                className="border border-border bg-[#F8F3EB]/60 dark:bg-[#2D2118]/45 hover:border-accent/30 transition-all duration-300 relative p-6 rounded-3xl"
              >
                <div className="w-12 h-12 rounded-2xl bg-accent/10 border border-accent/25 flex items-center justify-center text-accent mb-5">
                  <Icon className="w-5.5 h-5.5" />
                </div>

                <h3 className="text-lg font-bold text-foreground mb-2 font-serif">
                  {h.title}
                </h3>

                <p className="text-xs text-muted-foreground leading-relaxed font-sans">
                  {h.desc}
                </p>
              </Card>
            );
          })}
        </div>

      </div>
    </section>
  );
}
export default Welcome;
