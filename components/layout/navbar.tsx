/* eslint-disable react-hooks/set-state-in-effect */
"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useScroll } from '@/hooks/use-scroll';
import { Button } from '@/components/ui/button';
import { Menu, X } from 'lucide-react';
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
    { name: 'Blog', href: '/blog' },
    { name: 'Contact', href: '/contact' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'py-3 bg-[#FFF8F0]/90 border-b border-border/80 shadow-sm backdrop-blur-xl'
          : 'py-5 bg-transparent'
      }`}
    >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2.5 group">
              <div className="relative w-10 h-10 rounded-xl overflow-hidden shadow-sm group-hover:scale-105 transition-transform duration-200 shrink-0 bg-white border border-[#E7D8C9]/80 flex items-center justify-center p-1">
                <Image 
                  src="/images/fiji_logo.webp" 
                  alt="Fiji Dental Care" 
                  width={36} 
                  height={36} 
                  className="object-contain"
                  priority
                />
              </div>
              <span className="text-xl font-bold tracking-tight bg-gradient-to-r from-foreground to-foreground/80 bg-clip-text text-transparent font-serif">
                {settings.clinicName.split(' ').map((part, idx) => (
                  <React.Fragment key={idx}>
                    {idx > 0 ? <span className="text-accent font-sans ml-1">{part}</span> : part}
                  </React.Fragment>
                ))}
              </span>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden xl:flex items-center gap-1.5">
              {navLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold tracking-wide transition-all duration-200 hover:text-accent ${
                      isActive
                        ? 'text-accent bg-accent/5'
                        : 'text-muted-foreground hover:bg-secondary/10'
                    }`}
                  >
                    {link.name}
                  </Link>
                );
              })}
            </nav>

            {/* Right actions */}
            <div className="hidden xl:flex items-center gap-4">
              <Link href="/appointment">
                <Button variant="premium" size="sm" className="btn-magnetic bg-accent text-primary-foreground hover:opacity-90 transition-all font-sans font-bold shadow-md shadow-accent/20">
                  {settings.appointmentBtnText}
                </Button>
              </Link>
            </div>

            {/* Mobile Actions Menu Trigger */}
            <div className="flex items-center gap-3 xl:hidden">
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 rounded-xl border border-border bg-background/50 text-muted-foreground hover:text-foreground cursor-pointer"
                aria-label="Toggle menu"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="xl:hidden absolute top-full left-0 right-0 border-b border-border bg-[#FFF8F0]/95 backdrop-blur-xl animate-fade-in shadow-lg">
            <nav className="flex flex-col gap-1 p-4">
              {navLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`px-4 py-3 rounded-xl text-sm font-semibold transition-all ${
                      isActive
                        ? 'text-accent bg-accent/5'
                        : 'text-muted-foreground hover:bg-secondary/10'
                    }`}
                  >
                    {link.name}
                  </Link>
                );
              })}
              <div className="border-t border-border mt-3 pt-4 flex flex-col gap-3">
                <Link href="/appointment" className="w-full">
                  <Button variant="premium" className="w-full bg-accent text-primary-foreground font-bold shadow-md shadow-accent/25" size="lg">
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
