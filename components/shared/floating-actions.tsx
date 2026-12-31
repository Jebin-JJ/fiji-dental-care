"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Phone, Calendar } from 'lucide-react';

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
      <div className="fixed bottom-20 sm:bottom-22 md:bottom-8 right-3.5 sm:right-6 z-40 flex flex-col gap-2.5 sm:gap-3.5 items-end">
        {/* WhatsApp Button */}
        <a
          href="https://wa.me/919442157174?text=Hi%20Fiji%20Dental%20Care,%20I'd%20like%20to%20request%20an%20appointment."
          target="_blank"
          rel="noopener noreferrer"
          className="relative group w-11 h-11 sm:w-12 sm:h-12 bg-[#3A2519] hover:bg-[#4A3021] text-[#D6AD63] border border-[#E0B96F]/70 rounded-full flex items-center justify-center shadow-2xl shadow-black/40 hover:scale-105 active:scale-95 transition-all duration-300 cursor-pointer"
          aria-label="Contact on WhatsApp"
        >
          {/* Subtle ripple animation */}
          <span className="absolute inset-0 rounded-full bg-[#D6AD63]/20 animate-ping opacity-60 pointer-events-none" />
          <svg className="w-5 h-5 sm:w-5.5 sm:h-5.5 fill-[#25D366]" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M17.472 14.382c-.301-.15-1.78-.879-2.056-.979-.276-.1-.476-.15-.677.15-.2.301-.777.979-.953 1.18-.175.2-.351.226-.652.075s-1.272-.469-2.423-1.496c-.896-.799-1.501-1.786-1.677-2.087-.175-.301-.019-.464.132-.614.136-.135.301-.351.451-.527.15-.176.2-.301.301-.502.1-.2.05-.376-.025-.527-.075-.15-.677-1.633-.928-2.235-.244-.587-.493-.507-.677-.517l-.577-.01c-.2 0-.526.075-.802.376-.276.301-1.053 1.029-1.053 2.509s1.078 2.91 1.229 3.111c.15.2 2.122 3.241 5.141 4.545.718.31 1.279.495 1.716.634.721.23 1.377.198 1.896.12.578-.088 1.78-.727 2.031-1.431.251-.703.251-1.305.175-1.431-.075-.125-.276-.201-.577-.351zM12.042 21.666a9.58 9.58 0 0 1-4.887-1.336l-.35-.208-3.633.953.97-3.543-.228-.363a9.588 9.588 0 0 1-1.472-5.116c0-5.304 4.316-9.62 9.625-9.62a9.58 9.58 0 0 1 6.806 2.82 9.58 9.58 0 0 1 2.819 6.8c0 5.305-4.316 9.621-9.629 9.621zM12.042 0C5.402 0 0 5.402 0 12.042c0 2.121.554 4.19 1.608 6.015L0 24l6.113-1.603a12.003 12.003 0 0 0 5.929 1.552h.005c6.638 0 12.04-5.402 12.04-12.043 0-3.218-1.253-6.242-3.528-8.518A11.96 11.96 0 0 0 12.042 0z"/>
          </svg>
          
          {/* Hover label */}
          <span className="hidden sm:block absolute right-14 bg-[#3A2519] border border-[#E0B96F]/40 text-[#FFF8ED] text-xs font-semibold px-2.5 py-1 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none shadow-lg">
            Chat on WhatsApp
          </span>
        </a>

        {/* Direct Call Button */}
        <a
          href="tel:+919442157174"
          className="relative group w-11 h-11 sm:w-12 sm:h-12 bg-gradient-to-b from-[#6CF77E] to-[#0BC81F] hover:brightness-110 rounded-[28%] flex items-center justify-center shadow-2xl shadow-black/40 hover:scale-105 active:scale-95 transition-all duration-300 cursor-pointer"
          aria-label="Call Clinic"
        >
          <span className="absolute inset-0 rounded-[28%] bg-[#25D366]/25 animate-ping opacity-60 pointer-events-none" />
          <Phone aria-hidden="true" strokeWidth={1.5} className="relative w-5.5 h-5.5 sm:w-6 sm:h-6 fill-white text-white" />
          
          <span className="hidden sm:block absolute right-14 bg-[#3A2519] border border-[#E0B96F]/40 text-[#FFF8ED] text-xs font-semibold px-2.5 py-1 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none shadow-lg">
            Call Clinic
          </span>
        </a>
      </div>

      {/* Sticky Bottom Book Appointment CTA on Mobile */}
      <div 
        className={`fixed bottom-0 left-0 right-0 z-40 bg-[#3A2519]/95 dark:bg-[#2B1A12]/95 border-t border-border px-4 py-3 pb-safe backdrop-blur-xl md:hidden transition-transform duration-300 shadow-2xl ${
          isVisible ? 'translate-y-0' : 'translate-y-full'
        }`}
      >
        <div className="max-w-md mx-auto">
          <Link href="/appointment" className="w-full flex items-center justify-center gap-2">
            <button className="w-full bg-accent text-primary-foreground font-bold py-3 px-6 rounded-2xl shadow-lg flex items-center justify-center gap-2 text-xs sm:text-sm active:scale-98 transition-all duration-200 cursor-pointer btn-magnetic">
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
