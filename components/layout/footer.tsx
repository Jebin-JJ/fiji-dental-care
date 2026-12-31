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
    <footer className="bg-[#2B1A12] text-[#DCC7AC] border-t border-[#9A7545]/40 pt-16 pb-28 md:pb-12 relative overflow-hidden">
      {/* Background glow styling */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#D6AD63]/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#D6AD63]/3 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 md:gap-8 mb-12">
          
          {/* Clinic Brand & Info */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2.5 group">
              <div className="relative w-9 h-9 rounded-xl overflow-hidden bg-[#3A2519] border border-[#9A7545]/60 flex items-center justify-center p-1 shrink-0 group-hover:scale-105 transition-transform duration-200">
                <Image 
                  src="/images/fiji_logo.webp" 
                  alt="Fiji Dental Care" 
                  width={32} 
                  height={32} 
                  className="object-contain"
                />
              </div>
              <span className="text-lg font-bold tracking-tight text-[#FFF8ED] font-serif">
                Fiji Dental <span className="text-accent font-sans">Care</span>
              </span>
            </Link>
            <p className="text-sm leading-relaxed text-[#F0E3D1] max-w-sm">
              Hosur's premium dental clinic offering specialist-led dental implants, full-mouth restorations, and cosmetic smile designs in a warm, comfortable clinical environment.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a
                href="https://facebook.com/fijidentalcare"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-xl bg-[#3A2519] border border-[#9A7545]/50 flex items-center justify-center text-[#DCC7AC] hover:text-[#D6AD63] hover:border-[#D6AD63] transition-all duration-200"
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
                className="w-9 h-9 rounded-xl bg-[#3A2519] border border-[#9A7545]/50 flex items-center justify-center text-[#DCC7AC] hover:text-[#D6AD63] hover:border-[#D6AD63] transition-all duration-200"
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
            <h4 className="font-serif text-lg font-medium text-[#E8C77E] mb-5">Quick Links</h4>
            <ul className="space-y-2.5">
              {footerLinks.quick.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-sm text-[#F0E3D1] hover:text-[#E8C77E] transition-colors duration-200">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Links */}
          <div>
            <h4 className="font-serif text-lg font-medium text-[#E8C77E] mb-5">Treatments</h4>
            <ul className="space-y-2.5">
              {footerLinks.services.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-sm text-[#F0E3D1] hover:text-[#E8C77E] transition-colors duration-200">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Clinic Contact Details */}
          <div className="space-y-4">
            <h4 className="font-serif text-lg font-medium text-[#E8C77E] mb-2">Contact Fiji</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex gap-2.5 items-start">
                <MapPin className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                <span className="text-[#DCC7AC]">{settings.address}</span>
              </li>
              <li className="flex gap-2.5 items-center">
                <Phone className="w-4 h-4 text-accent shrink-0" />
                <a href={`tel:${settings.phone.replace(/[^\d+]/g, '')}`} className="hover:text-[#E8C77E] text-[#F0E3D1] transition-colors">
                  {settings.phone}
                </a>
              </li>
              <li className="flex gap-2.5 items-center">
                <Mail className="w-4 h-4 text-accent shrink-0" />
                <a href={`mailto:${settings.email}`} className="hover:text-[#E8C77E] text-[#F0E3D1] transition-colors">
                  {settings.email}
                </a>
              </li>
              <li className="flex gap-2.5 items-start">
                <Clock className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                <div>
                  <p className="text-[#FFF8ED] leading-normal">
                    Mon, Wed – Sun: 11:00 AM – 8:00 PM<br />
                    Tue: 4:00 PM – 8:00 PM
                  </p>
                  <p className="text-[10px] text-[#D6AD63] uppercase font-bold tracking-wider mt-0.5">Open All Days</p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-[#9A7545]/40 my-8" />

        {/* Footer Bottom */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-[#DCC7AC]">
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
