/* eslint-disable react-hooks/set-state-in-effect */
"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useScroll } from '@/hooks/use-scroll';
import { Button } from '@/components/ui/button';
import { Menu, X, MapPin, Clock, Phone } from 'lucide-react';
import { useGlobalSettings } from '@/hooks/use-global-settings';

export function Navbar() {
  const settings = useGlobalSettings();
  const scrolled = useScroll(20);
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Close mobile menu on page change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'About Us', href: '/about' },
    { name: 'Services', href: '/services' },
    { name: 'Meet the Doctor', href: '/meet-the-doctor' },
    { name: 'Smile Gallery', href: '/smile-gallery' },
    { name: 'Membership Plans', href: '/membership-plans' },
    { name: 'Contact', href: '/contact' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-300">
      {/* 1. Theme Color Top Ribbon */}
      <div className="bg-[#2B1A12] text-[#DCC7AC] border-b border-[#9A7545]/40 py-1.5 sm:py-2 text-[11px] sm:text-xs font-sans tracking-wide">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          
          {/* Location */}
          <div className="flex items-center gap-1.5 truncate">
            <MapPin className="w-3.5 h-3.5 text-accent shrink-0" />
            <a 
              href="https://www.google.com/maps/place/12%C2%B043'24.1%22N+77%C2%B049'48.9%22E/@12.723353,77.83024,17z" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="hover:text-white transition-colors truncate"
            >
              <span className="hidden sm:inline">M579, Vruksha Plaza, Rayakotta Housing Board, Hosur</span>
              <span className="sm:hidden">Rayakotta Housing Board, Hosur</span>
            </a>
          </div>

          {/* Clinical Timings */}
          <div className="hidden lg:flex items-center gap-1.5 text-[#DCC7AC]/90 shrink-0">
            <Clock className="w-3.5 h-3.5 text-accent shrink-0" />
            <span>Mon–Sun: 11:00 AM – 8:00 PM (Tue: 4 PM–8 PM)</span>
          </div>

          {/* Contact Number */}
          <div className="flex items-center gap-2 shrink-0 text-white font-medium">
            <Phone className="w-3.5 h-3.5 text-accent shrink-0" />
            <a href="tel:+919442157174" className="hover:text-accent transition-colors font-bold">
              +91 94421 57174
            </a>
          </div>

        </div>
      </div>

      {/* 2. Main Navigation Bar */}
      <div
        className={`transition-all duration-300 ${
          scrolled
            ? 'py-2.5 sm:py-3 bg-[#2B1A12]/95 border-b border-[#9A7545]/40 shadow-xl backdrop-blur-xl'
            : 'py-3 sm:py-4 bg-[#2B1A12]/90 border-b border-[#9A7545]/30 backdrop-blur-md'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-2">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 sm:gap-2.5 group min-w-0">
            <div className="relative w-8 h-8 sm:w-10 sm:h-10 rounded-xl overflow-hidden shadow-xs group-hover:scale-105 transition-transform duration-200 shrink-0 bg-[#3A2519] border border-[#9A7545]/60 flex items-center justify-center p-1">
              <Image 
                src="/images/fiji_logo.webp" 
                alt="Fiji Dental Care" 
                width={36} 
                height={36} 
                className="object-contain"
                priority
              />
            </div>
            <span className="text-base sm:text-xl font-bold tracking-tight bg-gradient-to-r from-foreground to-foreground/80 bg-clip-text text-transparent font-serif truncate">
              {settings.clinicName.split(' ').map((part, idx) => (
                <React.Fragment key={idx}>
                  {idx > 0 ? <span className="text-accent font-sans ml-1">{part}</span> : part}
                </React.Fragment>
              ))}
            </span>
          </Link>

          {/* Desktop Navigation (large laptops & desktops) */}
          <nav className="hidden xl:flex items-center gap-1">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative px-3 py-2 text-[0.84rem] font-medium tracking-wide transition-colors duration-200 whitespace-nowrap after:absolute after:inset-x-3 after:-bottom-0.5 after:h-px after:origin-left after:bg-[#E0B96F] after:transition-transform after:duration-300 ${
                    isActive
                      ? 'text-[#E8C77E] after:scale-x-100'
                      : 'text-[#F0E3D1] hover:text-[#FFF8ED] after:scale-x-0 hover:after:scale-x-100'
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </nav>

          {/* Right actions (Desktop) */}
          <div className="hidden xl:flex items-center gap-3 shrink-0">
            <Link href="/appointment">
              <Button variant="premium" size="sm" className="btn-magnetic bg-accent text-primary-foreground hover:opacity-90 transition-all font-sans font-bold shadow-md shadow-accent/20 px-4 py-2 text-xs">
                {settings.appointmentBtnText}
              </Button>
            </Link>
          </div>

          {/* Mobile & Tablet Actions / Trigger */}
          <div className="flex items-center gap-2 xl:hidden shrink-0">
            <Link href="/appointment" className="hidden sm:block md:hidden lg:block xl:hidden">
              <Button size="sm" className="bg-accent text-primary-foreground font-bold text-xs px-3 py-1.5 h-8">
                Book
              </Button>
            </Link>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl border border-border bg-background/80 text-[#F0E3D1] hover:text-[#FFF8ED] active:scale-95 transition-all cursor-pointer"
              aria-label="Toggle menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>
      </div>

      {/* Mobile & Tablet Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="xl:hidden absolute top-full left-0 right-0 border-b border-border bg-[#2B1A12]/98 backdrop-blur-2xl animate-fade-in shadow-2xl max-h-[calc(100vh-80px)] overflow-y-auto">
          <nav className="flex flex-col gap-1 p-4 sm:p-6 max-w-lg mx-auto">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`px-4 py-3.5 rounded-xl font-serif text-lg transition-colors flex items-center justify-between border-b border-[#9A7545]/25 ${
                    isActive
                      ? 'text-[#E8C77E] bg-[#4A3021]/60'
                      : 'text-[#FFF8ED] hover:bg-[#4A3021]/40 hover:text-[#E8C77E]'
                  }`}
                >
                  <span>{link.name}</span>
                  {isActive && <span className="w-1.5 h-1.5 rounded-full bg-accent" />}
                </Link>
              );
            })}
            <div className="border-t border-border mt-3 pt-4 flex flex-col gap-3">
              <Link href="/appointment" onClick={() => setMobileMenuOpen(false)} className="w-full">
                <Button variant="premium" className="w-full bg-accent text-primary-foreground font-bold shadow-md shadow-accent/25 py-3 text-sm" size="lg">
                  {settings.appointmentBtnText}
                </Button>
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}

export default Navbar;
