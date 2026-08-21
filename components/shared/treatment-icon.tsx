import React from 'react';

interface TreatmentIconProps {
  slug: string;
  className?: string;
}

export function TreatmentIcon({ slug, className = "w-6 h-6" }: TreatmentIconProps) {
  switch (slug) {
    case 'dental-implants':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
          {/* Tooth Crown (Top Part) */}
          <path d="M7 10c0-2.5 1.5-4 5-4s5 1.5 5 4c0 1.2-.8 2-1.5 2.5H8.5C7.8 12 7 11.2 7 10z" />
          {/* Abutment (Middle connector) */}
          <path d="M10 12.5h4v1.5h-4z" />
          {/* Implant Screw (Threads) */}
          <path d="M12 14v6.5" />
          <path d="M10.5 15.5h3" />
          <path d="M10.5 17h3" />
          <path d="M10.5 18.5h3" />
          {/* Tapered end */}
          <path d="M11 20.5l1 1 1-1" />
        </svg>
      );

    case 'cosmetic-dentistry':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
          {/* Healthy Tooth Outline */}
          <path d="M7 10c0-3 1.5-5 5-5s5 2 5 5c0 1.5-.5 3-1.5 4.5S14 18 14 20c0 .8-.4 1.2-.8 1.2s-.8-.8-1.2-3-1-3-1.5-4-.5 2-1 4.5-.8 1.5-1.2 1.5-.8-.4-.8-1.2c0-1.5-.5-3-1.5-4.5S7 11.5 7 10z" />
          {/* Sparkling Stars */}
          <path d="M18 3l1 2 2 1-2 1-1 2-1-2-2-1 2-1z" fill="currentColor" className="opacity-40" />
          <path d="M5 6l0.7 1.3 1.3 0.7-1.3 0.7L5 10l-0.7-1.3-1.3-0.7 1.3-0.7z" fill="currentColor" className="opacity-30" />
          <path d="M19 14l0.5 1 1 0.5-1 0.5-0.5 1-0.5-1-1-0.5 1-0.5z" fill="currentColor" className="opacity-30" />
        </svg>
      );

    case 'prosthodontics':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
          {/* Dental Crown Cap */}
          <path d="M5 8l2-4h10l2 4v2.5H5V8z" fill="none" />
          {/* Crown Peaks */}
          <path d="M5 8l3-2 4 2 4-2 3 2" />
          {/* Prepared Tooth Base */}
          <path d="M7.5 10.5v5c0 1.5-.5 2.5-1 2.5s-1-.8-1-2.5v-1.5" />
          <path d="M16.5 10.5v5c0 1.5.5 2.5 1 2.5s1-.8 1-2.5v-1.5" />
          <path d="M12 10.5v4" />
        </svg>
      );

    case 'general-dentistry':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
          {/* Healthy Tooth Outline */}
          <path d="M7 10c0-3 1.5-5 5-5s5 2 5 5c0 1.5-.5 3-1.5 4.5S14 18 14 20c0 .8-.4 1.2-.8 1.2s-.8-.8-1.2-3-1-3-1.5-4-.5 2-1 4.5-.8 1.5-1.2 1.5-.8-.4-.8-1.2c0-1.5-.5-3-1.5-4.5S7 11.5 7 10z" />
          {/* Protection Shield on Side */}
          <path d="M14 8h3.5a1 1 0 0 1 .8.5L20 12l-1.7 3.5a1 1 0 0 1-.8.5H14" />
          <path d="M17 10v4" />
          <path d="M15.5 12h3" />
        </svg>
      );

    case 'paediatric-dentistry':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
          {/* Baby Tooth Outline */}
          <path d="M7 10c0-2.5 1.5-4 5-4s5 1.5 5 4c0 1.2-.5 2.5-1.2 3.5S14 16.5 14 18c0 .6-.3 1-.6 1s-.6-.6-.9-2.2-.8-2.2-1.2-3-.4 1.5-.8 3.2-.6 1-.9 1-.6-.3-.6-1c0-1.2-.5-2.5-1.2-3.5S7 11.2 7 10z" />
          {/* Friendly Smile Face */}
          <circle cx="10" cy="9.5" r="0.5" fill="currentColor" />
          <circle cx="14" cy="9.5" r="0.5" fill="currentColor" />
          <path d="M10 12c.5.5 1.5.5 2 0" />
        </svg>
      );

    case 'root-canal':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
          {/* Tooth with Root Canal Inner Pulp chamber */}
          <path d="M7 10c0-3 1.5-5 5-5s5 2 5 5c0 1.5-.5 3-1.5 4.5S14 18 14 20c0 .8-.4 1.2-.8 1.2s-.8-.8-1.2-3-1-3-1.5-4-.5 2-1 4.5-.8 1.5-1.2 1.5-.8-.4-.8-1.2c0-1.5-.5-3-1.5-4.5S7 11.5 7 10z" />
          {/* Pulp cavity & root canal lines */}
          <path d="M10 11.5v4.5" />
          <path d="M14 11.5v4.5" />
          <path d="M12 7.5v3.5" />
        </svg>
      );

    default:
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
          <circle cx="12" cy="12" r="10" />
          <line x1="12" y1="8" x2="12" y2="16" />
          <line x1="8" y1="12" x2="16" y2="12" />
        </svg>
      );
  }
}
