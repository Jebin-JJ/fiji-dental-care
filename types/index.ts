export interface ServiceFaq {
  question: string;
  answer: string;
}

export interface Service {
  id: string;
  title: string;
  slug: string;
  overview: string;
  bodyCopy: string;
  whatWeOffer: string[];
  whoItsFor: string;
  whyChooseUs: string;
  faqs: ServiceFaq[];
  icon: string;
  image: string; // Legacy fallback
  heroImage: string;
  /** Optional CSS object-position for the hero crop, e.g. "50% 20%". Defaults to centre. */
  heroImagePosition?: string;
  bodyImage: string;
  whoItsForImage: string;
  /** Optional CSS object-position for the Who It's For photo crop. Defaults to centre. */
  whoItsForImagePosition?: string;
  whyChooseImage: string;
  /** Optional CSS object-position for the Why Choose photo crop. Defaults to centre. */
  whyChooseImagePosition?: string;
}

export interface Doctor {
  id: string;
  name: string;
  slug: string;
  role: string;
  credentials: string;
  image: string;
  bio: string;
  specialties: string[];
  schedule: string;
  education: string[];
  experience: string;
  phone: string;
  email: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  rating: number;
  text: string;
  date: string;
  image: string;
}

export interface GalleryCase {
  id: string;
  title: string;
  description: string;
  beforeImage: string;
  afterImage: string;
  category: string;
  /** Width / height of the (pre-aligned) before & after photos. */
  aspectRatio?: number;
  /** Short treatment facts shown with the case, each with an icon key. */
  highlights?: { icon: GalleryIconKey; text: string }[];
}

export type GalleryIconKey =
  | 'implant'
  | 'crown'
  | 'sparkle'
  | 'tooth'
  | 'smile'
  | 'chew'
  | 'shade'
  | 'face'
  | 'measure'
  | 'shield';
