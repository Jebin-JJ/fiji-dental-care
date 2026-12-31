// Single source of truth for the Page Content CMS.
//
// Every editable page lists its fields (grouped by page section) and the default
// copy shown when nothing has been saved. The admin editor, the content API and
// the public pages all read from here, so a field only appears in the editor if
// the public page actually renders it.
//
// Client-safe: no server-only imports.

import { homeFallback, doctorFallback } from './home-content';

export { mergeCmsContent } from './cms-merge';

export type CmsFieldType = 'text' | 'textarea' | 'image' | 'url';

export interface CmsField {
  key: string;
  label: string;
  type: CmsFieldType;
  help?: string;
}

export interface CmsGroup {
  title: string;
  fields: CmsField[];
}

export interface CmsPage {
  slug: string;
  title: string;
  description: string;
  /** Public URL this content appears on, for the "View page" link. */
  publicPath: string;
  groups: CmsGroup[];
  defaults: Record<string, string>;
}

const t = (key: string, label: string, help?: string): CmsField => ({ key, label, type: 'text', help });
const ta = (key: string, label: string, help?: string): CmsField => ({ key, label, type: 'textarea', help });
const img = (key: string, label: string): CmsField => ({ key, label, type: 'image' });
const url = (key: string, label: string): CmsField => ({ key, label, type: 'url', help: 'A page path like /appointment, or tel:/https: link' });

export const aboutDefaults = {
  title: 'About Fiji Dental Care',
  subtitle: 'Specialist Dental Care, Rooted in Hosur',
  introduction:
    "At Fiji Dental Care, we believe a healthy, confident smile shouldn't require compromise — not on quality, not on comfort, and not on trust. Located in Hosur, our clinic was built around a simple idea: that specialist-level dental expertise and genuine, patient-first care can exist in the same place.",
  mainImage: '/images/IMG-20260718-WA0019.jpg.jpeg',
};

export const servicesDefaults = {
  subtitle: 'Services Portfolio',
  title: 'Comprehensive, Specialist-Led\nDental Care for Every Age and Need',
  description:
    "At Fiji Dental Care, we offer a complete range of dental treatments — from routine check-ups to advanced implant and prosthodontic procedures — all delivered with the precision of specialist care and the comfort of a patient-first approach. Explore our services below, or book a consultation to discuss what's right for you.",
};

export const galleryDefaults = {
  title: 'Smile Gallery',
  subtitle: 'Smile Transformations',
  description:
    'Explore authentic transformations achieved by Dr. Ajila Theresita, MDS. Click any case below to interact with our before-and-after slider.',
};

export const membershipDefaults = {
  title: 'Quality Dental Care, Made Affordable and Predictable',
  subtitle: 'Membership Plans',
  description:
    "At Fiji Dental Care, we believe consistent dental care shouldn't come with financial surprises. Our membership plans are designed to make routine and advanced treatments more affordable — with transparent, tiered benefits for individuals, families, and seniors.",
};

export const contactDefaults = {
  subtitle: 'Contact Us',
  title: "We'd Love to Welcome You",
  description:
    'Have questions about diagnostic pricing, implants, or booking schedules? Connect with our clinic manager or visit us today.',
  hours: 'Mon, Wed – Sun: 11:00 AM – 8:00 PM\nTue: 4:00 PM – 8:00 PM',
  hoursNote: 'Open All Days of the Week',
};

export const cmsPages: CmsPage[] = [
  {
    slug: 'home',
    title: 'Home Page',
    description: 'Hero, section headings, buttons and closing call-to-action',
    publicPath: '/',
    defaults: homeFallback,
    groups: [
      {
        title: 'Hero',
        fields: [
          t('heroEyebrow', 'Small label above title'),
          t('heroTitle', 'Title'),
          ta('heroDescription', 'Description'),
          t('heroCtaText', 'Main button text'),
          url('heroCtaUrl', 'Main button link'),
          t('heroSecondaryCtaText', 'Second button text'),
          url('heroSecondaryCtaUrl', 'Second button link'),
          img('heroImageUrl', 'Hero image'),
          t('heroImageAlt', 'Hero image description (alt text)'),
        ],
      },
      {
        title: 'Doctor section',
        fields: [
          ta('doctorQuote', 'Quote'),
          t('doctorCtaText', 'Button text'),
          url('doctorCtaUrl', 'Button link'),
        ],
      },
      {
        title: 'Services section',
        fields: [
          t('servicesHeading', 'Heading'),
          ta('servicesDescription', 'Description'),
          t('servicesCtaText', 'Button text'),
          url('servicesCtaUrl', 'Button link'),
        ],
      },
      { title: 'Why choose us', fields: [t('whyChooseUsHeading', 'Heading')] },
      {
        title: 'Smile gallery section',
        fields: [
          t('galleryHeading', 'Heading'),
          ta('galleryDescription', 'Description'),
          t('galleryCtaText', 'Button text'),
          url('galleryCtaUrl', 'Button link'),
        ],
      },
      {
        title: 'Membership section',
        fields: [
          t('membershipHeading', 'Heading'),
          ta('membershipDescription', 'Description'),
          t('membershipCtaText', 'Button text'),
          url('membershipCtaUrl', 'Button link'),
        ],
      },
      {
        title: 'Contact section',
        fields: [
          t('contactHeading', 'Heading'),
          ta('contactDescription', 'Description'),
          t('contactCtaText', 'Button text'),
          url('contactCtaUrl', 'Button link'),
        ],
      },
      {
        title: 'Final call-to-action',
        fields: [
          t('finalCtaTitle', 'Title'),
          ta('finalCtaDescription', 'Description'),
          t('finalCtaCtaText', 'Button text'),
          url('finalCtaCtaUrl', 'Button link'),
        ],
      },
    ],
  },
  {
    slug: 'about',
    title: 'About Us',
    description: 'Page heading, introduction and main photo',
    publicPath: '/about',
    defaults: aboutDefaults,
    groups: [
      {
        title: 'Top of page',
        fields: [
          t('title', 'Title'),
          t('subtitle', 'Subtitle'),
          ta('introduction', 'Introduction'),
          img('mainImage', 'Main image'),
        ],
      },
    ],
  },
  {
    slug: 'services',
    title: 'Services Overview',
    description: 'Heading and introduction on the services page',
    publicPath: '/services',
    defaults: servicesDefaults,
    groups: [
      {
        title: 'Top of page',
        fields: [
          t('subtitle', 'Small label above title'),
          ta('title', 'Title', 'Press Enter to start a new line'),
          ta('description', 'Description'),
        ],
      },
    ],
  },
  {
    slug: 'meet-the-doctor',
    title: 'Meet the Doctor',
    description: 'Doctor name, qualifications, bio and photo (also used on the home page)',
    publicPath: '/meet-the-doctor',
    defaults: doctorFallback,
    groups: [
      {
        title: 'Doctor profile',
        fields: [
          t('doctorName', 'Name'),
          t('qualifications', 'Qualifications'),
          ta('bio', 'Biography'),
          img('profileImage', 'Profile photo'),
        ],
      },
    ],
  },
  {
    slug: 'gallery',
    title: 'Smile Gallery',
    description: 'Heading and introduction on the gallery page',
    publicPath: '/smile-gallery',
    defaults: galleryDefaults,
    groups: [
      {
        title: 'Top of page',
        fields: [t('title', 'Title'), t('subtitle', 'Subtitle'), ta('description', 'Description')],
      },
    ],
  },
  {
    slug: 'membership',
    title: 'Membership Plans',
    description: 'Heading and introduction on the membership page',
    publicPath: '/membership-plans',
    defaults: membershipDefaults,
    groups: [
      {
        title: 'Top of page',
        fields: [t('title', 'Title'), t('subtitle', 'Subtitle'), ta('description', 'Description')],
      },
    ],
  },
  {
    slug: 'contact',
    title: 'Contact Page',
    description: 'Heading, introduction and clinic hours',
    publicPath: '/contact',
    defaults: contactDefaults,
    groups: [
      {
        title: 'Top of page',
        fields: [t('subtitle', 'Small label above title'), t('title', 'Title'), ta('description', 'Description')],
      },
      {
        title: 'Clinic hours card',
        fields: [ta('hours', 'Hours', 'One line per day range'), t('hoursNote', 'Note under hours')],
      },
    ],
  },
];

export function getCmsPage(slug: string): CmsPage | undefined {
  return cmsPages.find((p) => p.slug === slug);
}

export function cmsFieldKeys(page: CmsPage): string[] {
  return page.groups.flatMap((g) => g.fields.map((f) => f.key));
}
