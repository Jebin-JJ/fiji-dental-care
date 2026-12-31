import { mergeCmsContent } from './cms-merge';

// Fallback copy for the homepage. Every key mirrors a field editable in
// Admin → Content → home, so CMS edits flow straight into the page.
export const homeFallback = {
  heroEyebrow: 'Specialist care, rooted in Hosur',
  heroTitle: 'Your Signature Smile, Exquisitely Crafted',
  heroDescription:
    'Led by Dr. Ajila Theresita, MDS, Prosthodontist & Implantologist, Fiji Dental Care brings specialist implant and restorative dentistry to Hosur, with the warmth of a family practice.',
  heroCtaText: 'Book an Appointment',
  heroCtaUrl: '/appointment',
  heroSecondaryCtaText: 'Call +91 94421 57174',
  heroSecondaryCtaUrl: 'tel:+919442157174',
  heroImageUrl: '/images/warm-smile.png',
  heroImageAlt: 'A patient smiling in the Fiji Dental Care lounge',

  doctorQuote:
    'My goal is to give every patient a smile that feels natural, functions perfectly, and lasts a lifetime.',
  doctorCtaText: 'Book a Consultation with Dr. Ajila',
  doctorCtaUrl: '/appointment',

  servicesHeading: 'Comprehensive Dental Care Under One Roof',
  servicesDescription:
    'From routine care to advanced restorative treatments, we offer a full range of dental services for every age and need.',
  servicesCtaText: 'View All Services',
  servicesCtaUrl: '/services',

  whyChooseUsHeading: 'Why Patients Choose Fiji Dental Care',

  galleryHeading: 'Real Smiles, Real Transformations',
  galleryDescription:
    'See the difference specialist care can make. Browse our gallery of smile transformations achieved through implants, cosmetic treatments, and full-mouth restorations.',
  galleryCtaText: 'View Smile Gallery',
  galleryCtaUrl: '/smile-gallery',

  membershipHeading: 'Quality Dental Care, Made Affordable',
  membershipDescription:
    'We offer flexible membership plans for individuals, families, and seniors, along with easy payment options — so quality dental care is always within reach.',
  membershipCtaText: 'Explore Membership Plans',
  membershipCtaUrl: '/membership-plans',

  contactHeading: 'Visit Us in Hosur',
  contactDescription:
    "We'd love to welcome you to Fiji Dental Care. Book your appointment today and take the first step toward a healthier, more confident smile.",
  contactCtaText: 'Book an Appointment',
  contactCtaUrl: '/appointment',

  finalCtaTitle: 'Ready for a Healthier, More Confident Smile?',
  finalCtaDescription: 'Book your appointment with Dr. Ajila Theresita today.',
  finalCtaCtaText: 'Book an Appointment',
  finalCtaCtaUrl: '/appointment',
};

export type HomeContent = typeof homeFallback;

export const doctorFallback = {
  doctorName: 'Dr. Ajila Theresita',
  qualifications: 'MDS (Prosthodontics and Implantology)',
  bio: 'Dr. Ajila Theresita, MDS, is a highly trained Prosthodontist and Implantologist dedicated to restoring smiles with precision and artistry. Specializing in dental implants, full-mouth rehabilitation, crowns, bridges, and smile makeovers, Dr. Ajila combines clinical excellence with a gentle, patient-centered approach.',
  profileImage: '/images/dr-ajila-theresita.png',
};

export type DoctorContent = typeof doctorFallback;

/** Overlay CMS values on a fallback; blank or missing values keep the fallback. */
export function withFallback<T extends Record<string, string>>(content: unknown, fallback: T): T {
  return mergeCmsContent(content, fallback);
}
