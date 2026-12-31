import { prisma } from './db';
import { mergeCmsContent } from './cms-merge';

/** Server-side: saved CMS copy for a page, with blanks filled from the fallback. */
export async function getPageContent<T extends Record<string, string>>(slug: string, fallback: T): Promise<T> {
  try {
    const record = await prisma.pageContent.findUnique({
      where: { pageSlug: slug }
    });
    if (!record) return fallback;
    return mergeCmsContent(JSON.parse(record.content), fallback);
  } catch (error) {
    console.error(`Error loading page content for ${slug}:`, error);
    return fallback;
  }
}

export async function getGlobalSettings() {
  try {
    const settings = await prisma.globalSettings.findFirst();
    return settings || {
      clinicName: 'Fiji Dental Care',
      logoUrl: '/images/IMG-20260718-WA0012.jpg.jpeg',
      phone: '+91 94421 57174',
      whatsapp: '9442157174',
      email: 'drajila@fijidentalcare.com',
      address: 'M579, Vruksha Plaza, Shop no. 4, Rayakotta Housing Board, Phase 10, Hosur - 635109',
      appointmentBtnText: 'Book Appointment'
    };
  } catch (error) {
    console.error('Error loading global settings:', error);
    return {
      clinicName: 'Fiji Dental Care',
      logoUrl: '/images/IMG-20260718-WA0012.jpg.jpeg',
      phone: '+91 94421 57174',
      whatsapp: '9442157174',
      email: 'drajila@fijidentalcare.com',
      address: 'M579, Vruksha Plaza, Shop no. 4, Rayakotta Housing Board, Phase 10, Hosur - 635109',
      appointmentBtnText: 'Book Appointment'
    };
  }
}
