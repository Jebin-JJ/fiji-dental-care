import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding initial Website Content and Global Settings...');

  // 1. Home Page Content
  const homeContent = {
    heroTitle: 'Your Smile, Our Specialty',
    heroSubtitle: 'Advanced Prosthodontic & Implant Care in the Heart of Hosur',
    heroDescription: 'Led by Dr. Ajila Theresita, MDS — Prosthodontist & Implantologist — Fiji Dental Care combines specialist expertise with warm, patient-first dentistry for the whole family.',
    heroCtaText: 'Book an Appointment',
    heroImageUrl: '/images/hero-bg.jpg',
    servicesHeading: 'Comprehensive Dental Care Under One Roof',
    servicesDescription: 'From routine care to advanced restorative treatments, we offer a full range of dental services for every age and need.',
    whyChooseUsHeading: 'Why Choose Fiji Dental Care'
  };

  await prisma.pageContent.upsert({
    where: { pageSlug: 'home' },
    update: {},
    create: {
      pageSlug: 'home',
      content: JSON.stringify(homeContent)
    }
  });

  // 2. About Us Content
  const aboutContent = {
    title: 'About Fiji Dental Care',
    subtitle: 'Specialist Dental Care, Rooted in Hosur',
    introduction: 'At Fiji Dental Care, we believe a healthy, confident smile shouldn\'t require compromise — not on quality, not on comfort, and not on trust. Located in Hosur, our clinic was built around a simple idea: that specialist-level dental expertise and genuine, patient-first care can exist in the same place.',
    mission: 'At the heart of it, Fiji Dental Care exists to make excellent dentistry accessible, understandable, and comfortable — for every member of your family, at every stage of life.',
    vision: 'To establish Hosur\'s leading prosthodontic and implant center, providing world-class specialist treatments locally so patients never have to travel for precision oral care.',
    mainImage: '/images/IMG-20260718-WA0012.jpg.jpeg'
  };

  await prisma.pageContent.upsert({
    where: { pageSlug: 'about' },
    update: {},
    create: {
      pageSlug: 'about',
      content: JSON.stringify(aboutContent)
    }
  });

  // 3. Services Page Content
  const servicesContent = {
    title: 'Our Services',
    subtitle: 'Comprehensive, Specialist-Led Dental Solutions',
    description: 'From routine check-ups and cleanings to advanced dental implants and full-mouth rehabilitation, our clinic is equipped to handle all your oral health needs under one roof.'
  };

  await prisma.pageContent.upsert({
    where: { pageSlug: 'services' },
    update: {},
    create: {
      pageSlug: 'services',
      content: JSON.stringify(servicesContent)
    }
  });

  // 4. Meet The Doctor Content
  const doctorContent = {
    doctorName: 'Dr. Ajila Theresita',
    qualifications: 'MDS (Prosthodontics and Implantology)',
    bio: 'Dr. Ajila Theresita, MDS, is a highly trained Prosthodontist and Implantologist dedicated to restoring smiles with precision and artistry. Specializing in dental implants, full-mouth rehabilitation, crowns, bridges, and smile makeovers, Dr. Ajila combines clinical excellence with a gentle, patient-centered approach. With a strong foundation in advanced prosthodontic techniques, she is passionate about helping patients regain not just their bite, but their confidence.',
    specializations: 'Dental Implants, Full-Mouth Rehabilitation, Crowns & Bridges, Smile Makeovers & Aesthetics',
    profileImage: '/images/dental_profile.webp'
  };

  await prisma.pageContent.upsert({
    where: { pageSlug: 'meet-the-doctor' },
    update: {},
    create: {
      pageSlug: 'meet-the-doctor',
      content: JSON.stringify(doctorContent)
    }
  });

  // 5. Contact Content
  const contactContent = {
    title: 'Contact Us',
    description: 'We are here to help. Reach out to schedule a consultation, ask a question, or visit our clinic in Hosur.',
    address: 'M579, Vruksha Plaza, Shop no. 4, Rayakotta Housing Board, Phase 10, Hosur - 635109',
    phone: '+91 94421 57174',
    email: 'info@fijidentalcare.in',
    hours: 'Mon - Sat: 9:00 AM - 8:00 PM\nSunday: Clinic Closed'
  };

  await prisma.pageContent.upsert({
    where: { pageSlug: 'contact' },
    update: {},
    create: {
      pageSlug: 'contact',
      content: JSON.stringify(contactContent)
    }
  });

  // 6. Global Settings
  const existingSettings = await prisma.globalSettings.findFirst();
  if (!existingSettings) {
    await prisma.globalSettings.create({
      data: {
        clinicName: 'Fiji Dental Care',
        logoUrl: '/images/IMG-20260718-WA0012.jpg.jpeg',
        phone: '+91 94421 57174',
        whatsapp: '9442157174',
        email: 'info@fijidentalcare.in',
        address: 'M579, Vruksha Plaza, Shop no. 4, Rayakotta Housing Board, Phase 10, Hosur - 635109',
        appointmentBtnText: 'Book Appointment'
      }
    });
  }

  console.log('Seed completed successfully!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
