"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Phone, MessageSquare, Calendar } from 'lucide-react';

export function FloatingActions() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', toggleVisibility);
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  return (
    <>
      {/* Floating Buttons Group (Desktop & Mobile) */}
      <div className="fixed bottom-24 md:bottom-8 right-6 z-40 flex flex-col gap-3.5 items-end">
        {/* WhatsApp Button */}
        <a
          href="https://wa.me/919442157174?text=Hi%20Fiji%20Dental%20Care,%20I'd%20like%20to%20request%20an%20appointment."
          target="_blank"
          rel="noopener noreferrer"
          className="relative group w-12 h-12 bg-emerald-600 hover:bg-emerald-700 text-white rounded-full flex items-center justify-center shadow-xl hover:scale-110 active:scale-95 transition-all duration-200 cursor-pointer"
          aria-label="Contact on WhatsApp"
        >
          {/* Ripple animation */}
          <span className="absolute inset-0 rounded-full bg-emerald-600/30 animate-ping opacity-75 pointer-events-none" />
          <MessageSquare className="w-5.5 h-5.5 fill-white text-emerald-600" />
          
          {/* Hover label */}
          <span className="absolute right-14 bg-[#2D2118] border border-[#4A3428] text-white text-xs font-semibold px-2.5 py-1 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
            Chat on WhatsApp
          </span>
        </a>

        {/* Direct Call Button */}
        <a
          href="tel:+919442157174"
          className="relative group w-12 h-12 bg-accent hover:bg-accent/90 text-primary-foreground rounded-full flex items-center justify-center shadow-xl hover:scale-110 active:scale-95 transition-all duration-200 cursor-pointer"
          aria-label="Call Clinic"
        >
          <span className="absolute inset-0 rounded-full bg-accent/30 animate-ping opacity-75 pointer-events-none" />
          <Phone className="w-5.5 h-5.5 fill-current text-primary-foreground" />
          
          <span className="absolute right-14 bg-[#2D2118] border border-[#4A3428] text-white text-xs font-semibold px-2.5 py-1 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
            Call Clinic
          </span>
        </a>
      </div>

      {/* Sticky Bottom Book Appointment CTA on Mobile */}
      <div 
        className={`fixed bottom-0 left-0 right-0 z-40 bg-[#FFF8F0]/90 dark:bg-[#1A120B]/90 border-t border-border p-3.5 backdrop-blur-xl md:hidden transition-transform duration-300 shadow-2xl ${
          isVisible ? 'translate-y-0' : 'translate-y-full'
        }`}
      >
        <div className="max-w-md mx-auto">
          <Link href="/appointment" className="w-full flex items-center justify-center gap-2">
            <button className="w-full bg-accent text-primary-foreground font-bold py-3 px-6 rounded-2xl shadow-lg flex items-center justify-center gap-2 text-sm active:scale-98 transition-all duration-200 cursor-pointer btn-magnetic">
              <Calendar className="w-4 h-4 shrink-0" />
              Book Appointment Now
            </button>
          </Link>
        </div>
      </div>
    </>
  );
}
export default FloatingActions;
