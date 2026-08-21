import { prisma } from './db';

export async function getPageContent(slug: string, fallback: Record<string, string>) {
  try {
    const record = await prisma.pageContent.findUnique({
      where: { pageSlug: slug }
    });
    if (!record) return fallback;
    const content = JSON.parse(record.content);
    return { ...fallback, ...content };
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
