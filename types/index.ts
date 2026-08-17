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
  bodyImage: string;
  whoItsForImage: string;
  whyChooseImage: string;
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
}
