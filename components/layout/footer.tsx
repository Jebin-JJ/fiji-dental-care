"use client";

import Link from 'next/link';
import Image from 'next/image';
import { Mail, Phone, MapPin, Clock, ShieldCheck } from 'lucide-react';
import { useGlobalSettings } from '@/hooks/use-global-settings';

export function Footer() {
  const settings = useGlobalSettings();
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    quick: [
      { name: 'Home', href: '/' },
      { name: 'About Us', href: '/about' },
      { name: 'Meet the Doctor', href: '/meet-the-doctor' },
      { name: 'Smile Gallery', href: '/smile-gallery' },
      { name: 'Membership Plans', href: '/membership-plans' },
    ],
    services: [
      { name: 'Dental Implants', href: '/services/dental-implants' },
      { name: 'Cosmetic Dentistry', href: '/services/cosmetic-dentistry' },
      { name: 'Prosthodontics', href: '/services/prosthodontics' },
      { name: 'General Dentistry', href: '/services/general-dentistry' },
      { name: 'Paediatric Dentistry', href: '/services/paediatric-dentistry' },
      { name: 'Root Canal Treatment', href: '/services/root-canal' },
    ],
    legal: [
      { name: 'Privacy Policy', href: '/privacy-policy' },
      { name: 'Terms of Service', href: '/terms' },
      { name: 'Contact Us', href: '/contact' },
    ],
  };

  return (
    <footer className="bg-[#2D2118] text-[#E7D8C9]/70 border-t border-[#4A3428] pt-16 pb-28 md:pb-12 relative overflow-hidden">
      {/* Background glow styling */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#C9A66B]/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#C9A66B]/3 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 md:gap-8 mb-12">
          
          {/* Clinic Brand & Info */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2.5 group">
              <div className="relative w-9 h-9 rounded-xl overflow-hidden bg-white/90 border border-[#C9A66B]/30 flex items-center justify-center p-1 shrink-0 group-hover:scale-105 transition-transform duration-200">
                <Image 
                  src="/images/fiji_logo.webp" 
                  alt="Fiji Dental Care" 
                  width={32} 
                  height={32} 
                  className="object-contain"
                />
              </div>
              <span className="text-lg font-bold tracking-tight text-white font-serif">
                Fiji Dental <span className="text-accent font-sans">Care</span>
              </span>
            </Link>
            <p className="text-xs leading-relaxed text-[#E7D8C9]/60 max-w-sm">
              Hosur's premium dental clinic offering specialist-led dental implants, full-mouth restorations, and cosmetic smile designs in a warm, comfortable clinical environment.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a
                href="https://facebook.com/fijidentalcare"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-xl bg-[#4A3428]/80 border border-[#6B4F3F]/50 flex items-center justify-center text-[#E7D8C9]/60 hover:text-white hover:bg-[#6B4F3F] hover:border-accent/40 transition-all duration-200"
                aria-label="Facebook"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
              </a>
              <a
                href="https://instagram.com/fijidentalcare"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-xl bg-[#4A3428]/80 border border-[#6B4F3F]/50 flex items-center justify-center text-[#E7D8C9]/60 hover:text-white hover:bg-[#6B4F3F] hover:border-accent/40 transition-all duration-200"
                aria-label="Instagram"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" xmlns="http://www.w3.org/2000/svg">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xs font-bold text-white tracking-wider uppercase mb-4 font-sans">Quick Links</h4>
            <ul className="space-y-2.5">
              {footerLinks.quick.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-xs hover:text-accent transition-colors duration-200">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Links */}
          <div>
            <h4 className="text-xs font-bold text-white tracking-wider uppercase mb-4 font-sans">Treatments</h4>
            <ul className="space-y-2.5">
              {footerLinks.services.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-xs hover:text-accent transition-colors duration-200">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Clinic Contact Details */}
          <div className="space-y-4">
            <h4 className="text-xs font-bold text-white tracking-wider uppercase mb-1 font-sans">Contact Fiji</h4>
            <ul className="space-y-3 text-xs">
              <li className="flex gap-2.5 items-start">
                <MapPin className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                <span>{settings.address}</span>
              </li>
              <li className="flex gap-2.5 items-center">
                <Phone className="w-4 h-4 text-accent shrink-0" />
                <a href={`tel:${settings.phone}`} className="hover:text-accent transition-colors">
                  {settings.phone}
                </a>
              </li>
              <li className="flex gap-2.5 items-center">
                <Mail className="w-4 h-4 text-accent shrink-0" />
                <a href={`mailto:${settings.email}`} className="hover:text-accent transition-colors">
                  {settings.email}
                </a>
              </li>
              <li className="flex gap-2.5 items-start">
                <Clock className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                <div>
                  <p className="text-white leading-normal">
                    Mon, Wed – Sun: 11:00 AM – 8:00 PM<br />
                    Tue: 4:00 PM – 8:00 PM
                  </p>
                  <p className="text-[10px] text-[#E7D8C9]/40 uppercase font-bold tracking-wider mt-0.5">Open All Days</p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-[#4A3428] my-8" />

        {/* Footer Bottom */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-[10px] text-[#E7D8C9]/40">
          <p>© {currentYear} Fiji Dental Care. All rights reserved.</p>
          <div className="flex items-center gap-4">
            {footerLinks.legal.map((link) => (
              <Link key={link.name} href={link.href} className="hover:text-accent transition-colors duration-200">
                {link.name}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
export default Footer;
