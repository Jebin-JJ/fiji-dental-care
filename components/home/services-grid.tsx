"use client";

import React from 'react';
import Link from 'next/link';
import * as Icons from 'lucide-react';
import { services } from '@/lib/db';
import { SectionHeader } from '@/components/shared/section-header';
import { Card, CardContent } from '@/components/ui/card';

export function ServicesGrid() {
  return (
    <section className="py-20 md:py-28 bg-[#FFF8F0] dark:bg-[#1A120B] relative overflow-hidden border-t border-border">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-accent/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <SectionHeader
          title="Comprehensive Dental Care Under One Roof"
          subtitle="Our Services"
          description="From routine care to advanced restorative treatments, we offer a full range of dental services for every age and need."
          align="center"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {services.map((service) => {
            const IconComponent = (Icons as any)[service.icon] || Icons.Activity;
            
            return (
              <Link key={service.id} href={`/services/${service.slug}`} className="group">
                <Card className="h-full border border-border bg-[#F8F3EB]/40 dark:bg-[#2D2118]/25 hover:border-accent/30 transition-all duration-300 relative overflow-hidden flex flex-col p-6 rounded-3xl">
                  {/* Subtle top card glow */}
                  <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-accent/0 via-accent/60 to-accent/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  
                  <div className="w-12 h-12 rounded-2xl bg-accent/10 border border-accent/25 flex items-center justify-center text-accent mb-5 group-hover:scale-105 group-hover:bg-accent group-hover:text-primary-foreground transition-all duration-300 shadow-sm">
                    <IconComponent className="w-5.5 h-5.5" />
                  </div>

                  <h3 className="text-lg font-bold text-foreground mb-2 group-hover:text-accent transition-colors duration-200 font-serif">
                    {service.title}
                  </h3>

                  <p className="text-xs text-muted-foreground leading-relaxed flex-grow font-sans">
                    {service.overview}
                  </p>

                  <div className="mt-6 pt-4 border-t border-border/60 flex justify-between items-center text-xs font-semibold text-accent font-sans">
                    <span>Specialist Care</span>
                    <span className="flex items-center gap-1 group-hover:translate-x-1.5 transition-transform duration-200">
                      Learn More <Icons.ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </Card>
              </Link>
            );
          })}
        </div>
        
        <div className="text-center mt-12 font-sans">
          <Link href="/services">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-accent hover:underline cursor-pointer tracking-wider uppercase">
              View All Specialist Solutions <Icons.ArrowRight className="w-3.5 h-3.5" />
            </span>
          </Link>
        </div>

      </div>
    </section>
  );
}
export default ServicesGrid;
