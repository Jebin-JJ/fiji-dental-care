"use client";

import React from 'react';
import { CheckCircle, ShieldCheck, Heart, Sparkles } from 'lucide-react';

export function WhyChooseUs() {
  const points = [
    {
      title: 'Specialist Prosthodontist & Implantologist',
      desc: 'Dr. Ajila Theresita MDS brings advanced specialist-level clinical diagnostics and restorations locally to Hosur.'
    },
    {
      title: 'Modern Equipment & Sterilization',
      desc: 'We invest in advanced digital dental systems and strictly observe Class-B autoclave safety and hygiene standards.'
    },
    {
      title: 'Personalized Treatment Plans',
      desc: 'Every mouth is unique. We design custom treatment plans tailored around your anatomical structure and budget.'
    },
    {
      title: 'Transparent Pricing & Plans',
      desc: 'Enjoy clear, pre-disclosed costs before treatment starts. We offer flexible membership plans to make care affordable.'
    },
    {
      title: 'Comfortable, Anxiety-Free Visit',
      desc: 'Experience gentle dentistry in a calming environment built to eliminate stress for children and seniors alike.'
    },
    {
      title: 'Conveniently Located in Hosur',
      desc: 'Easy accessibility and spacious parking at Rayakotta Housing Board make scheduling visits simple and comfortable.'
    }
  ];

  return (
    <section className="py-20 md:py-28 bg-[#F8F3EB]/40 dark:bg-[#2D2118]/10 relative overflow-hidden border-t border-border">
      {/* Abstract Grid background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(201,166,107,0.015)_1px,transparent_1px),linear-gradient(to_bottom,rgba(201,166,107,0.015)_1px,transparent_1px)] bg-[size:3rem_3rem] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Text */}
          <div className="lg:col-span-5 space-y-6">
            <span className="text-[10px] font-bold tracking-widest text-accent uppercase bg-accent/10 px-3 py-1 rounded-full inline-block font-sans">
              Why Choose Us
            </span>
            <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-foreground font-serif leading-tight">
              Why Patients Choose Fiji Dental Care
            </h2>
            <p className="text-muted-foreground leading-relaxed text-sm md:text-base font-sans">
              We combine post-graduate dental diagnostics with specialized, gentle hospitality to deliver premium outcomes without requiring long travels to Chennai or Bangalore.
            </p>
          </div>

          {/* Right Checklist Grid */}
          <div className="lg:col-span-7">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {points.map((point, idx) => (
                <div 
                  key={idx} 
                  className="p-6 rounded-3xl border border-border bg-[#F8F3EB]/60 dark:bg-[#2D2118]/25 hover:border-accent/20 transition-all duration-300 shadow-sm"
                >
                  <div className="w-10 h-10 rounded-2xl bg-accent/10 border border-accent/25 flex items-center justify-center text-accent mb-4">
                    <CheckCircle className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-bold text-foreground mb-2 font-serif">
                    {point.title}
                  </h3>
                  <p className="text-xs text-muted-foreground leading-relaxed font-sans">
                    {point.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
export default WhyChooseUs;
