"use client";

import React from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Sparkles, ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <section className="min-h-[75vh] flex items-center justify-center bg-[#FFF8F0] dark:bg-[#1A120B] py-16 px-4 font-sans">
      {/* Background glowing effects */}
      <div className="absolute top-1/4 left-1/4 w-80 h-80 bg-accent/5 rounded-full blur-3xl pointer-events-none" />
      
      <div className="max-w-md w-full text-center space-y-6 relative z-10">
        
        {/* Logo */}
        <div className="w-16 h-16 rounded-3xl bg-accent/10 border border-accent/25 flex items-center justify-center text-accent mx-auto">
          <Sparkles className="w-8 h-8" />
        </div>

        <div className="space-y-2">
          <span className="text-xs font-bold tracking-widest text-accent uppercase bg-accent/10 px-3 py-1 rounded-full inline-block">
            404 Error
          </span>
          <h1 className="text-3xl md:text-4xl font-extrabold text-foreground tracking-tight font-serif">
            Page Not Found
          </h1>
          <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed max-w-xs mx-auto">
            The page you are trying to view does not exist. It might have been moved, renamed, or is currently unavailable.
          </p>
        </div>

        <div className="pt-2">
          <Link href="/">
            <Button variant="premium" className="flex items-center gap-1.5 mx-auto bg-accent text-primary-foreground font-bold btn-magnetic">
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Home</span>
            </Button>
          </Link>
        </div>

      </div>
    </section>
  );
}
