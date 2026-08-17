/* eslint-disable react-hooks/set-state-in-effect */
"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useTheme } from 'next-themes';
import { useScroll } from '@/hooks/use-scroll';
import { Button } from '@/components/ui/button';
import { Menu, X, Sun, Moon, Sparkles } from 'lucide-react';
import { useGlobalSettings } from '@/hooks/use-global-settings';

export function Navbar() {
  const settings = useGlobalSettings();
  const scrolled = useScroll(20);
  const pathname = usePathname();
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Avoid hydration mismatch
  useEffect(() => {
    setMounted(true);
  }, []);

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
    <>
      {/* Scroll Progress Indicator */}
      <ScrollProgress />

      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'py-3 bg-[#FFF8F0]/80 dark:bg-[#1A120B]/80 border-b border-border shadow-sm backdrop-blur-xl'
            : 'py-5 bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2 group">
              <div className="w-9 h-9 rounded-xl bg-primary flex items-center justify-center text-primary-foreground shadow-md shadow-primary/10 group-hover:scale-105 transition-transform duration-200">
                <Sparkles className="w-5 h-5 text-accent" />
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
                        ? 'text-accent bg-accent/5 dark:bg-accent/10'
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
              {/* Theme Switcher */}
              {mounted && (
                <button
                  onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                  className="p-2 rounded-xl border border-border bg-background/50 hover:bg-secondary transition-colors cursor-pointer text-muted-foreground hover:text-foreground"
                  aria-label="Toggle theme"
                >
                  {theme === 'dark' ? (
                    <Sun className="w-4 h-4 text-amber-400" />
                  ) : (
                    <Moon className="w-4 h-4 text-slate-800" />
                  )}
                </button>
              )}

              <Link href="/appointment">
                <Button variant="premium" size="sm" className="btn-magnetic bg-accent text-primary-foreground hover:opacity-90 transition-all font-sans font-bold shadow-md shadow-accent/20">
                  {settings.appointmentBtnText}
                </Button>
              </Link>
            </div>

            {/* Mobile Actions Menu Trigger */}
            <div className="flex items-center gap-3 xl:hidden">
              {/* Theme Switcher Mobile */}
              {mounted && (
                <button
                  onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                  className="p-2 rounded-xl border border-border bg-background/50 text-muted-foreground hover:text-foreground"
                  aria-label="Toggle theme"
                >
                  {theme === 'dark' ? (
                    <Sun className="w-4 h-4 text-amber-400" />
                  ) : (
                    <Moon className="w-4 h-4 text-slate-800" />
                  )}
                </button>
              )}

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
          <div className="xl:hidden absolute top-full left-0 right-0 border-b border-border bg-[#FFF8F0]/95 dark:bg-[#1A120B]/95 backdrop-blur-xl animate-fade-in shadow-lg">
            <nav className="flex flex-col gap-1 p-4">
              {navLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`px-4 py-3 rounded-xl text-sm font-semibold transition-all ${
                      isActive
                        ? 'text-accent bg-accent/5 dark:bg-accent/10'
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
    </>
  );
}

// Inline helper for scroll progress
function ScrollProgress() {
  const [width, setWidth] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (totalScroll > 0) {
        const scrolledPercentage = (window.scrollY / totalScroll) * 100;
        setWidth(scrolledPercentage);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="fixed top-0 left-0 right-0 h-1 bg-transparent z-[100] pointer-events-none">
      <div 
        className="h-full bg-gradient-to-r from-accent via-gold to-accent transition-all duration-75"
        style={{ width: `${width}%` }}
      />
    </div>
  );
}
export default Navbar;
