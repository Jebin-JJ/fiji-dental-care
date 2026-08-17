import { PrismaClient } from '@prisma/client';
import crypto from 'crypto';

const prisma = new PrismaClient();

// Local copy of password hashing to avoid next.js module mapping issues in ts-node/tsx environment
function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString('hex');
  const hash = crypto.scryptSync(password, salt, 64).toString('hex');
  return `${salt}:${hash}`;
}

async function main() {
  console.log('Seeding Fiji Dental Care Database (Phase 2)...');

  // 1. Seed Admin User
  const adminEmail = process.env.ADMIN_EMAIL || 'admin@fijidentalcare.in';
  const adminPassword = process.env.ADMIN_PASSWORD || 'Password123';
  const passwordHash = hashPassword(adminPassword);

  const admin = await prisma.adminUser.upsert({
    where: { email: adminEmail },
    update: {
      name: 'Clinic Manager',
      passwordHash: passwordHash,
    },
    create: {
      email: adminEmail,
      name: 'Clinic Manager',
      passwordHash: passwordHash,
    },
  });

  console.log(`Admin user created/updated: ${admin.email}`);

  // 2. Clear existing seed/demo data
  await prisma.appointment.deleteMany({
    where: {
      OR: [
        { name: { contains: '(Seed Data)' } },
        { name: { contains: '(Demo)' } },
      ],
    },
  });

  await prisma.enquiry.deleteMany({
    where: {
      OR: [
        { name: { contains: '(Seed Data)' } },
        { name: { contains: '(Demo)' } },
      ],
    },
  });

  await prisma.blogPost.deleteMany({
    where: {
      OR: [
        { title: { contains: '(Seed Data)' } },
        { title: { contains: '(Demo)' } },
      ],
    },
  });

  await prisma.notification.deleteMany({});

  // 3. Seed Appointments (Today's date is calculated dynamically to test Today's Schedule)
  const todayStr = new Date().toISOString().split('T')[0];
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const tomorrowStr = tomorrow.toISOString().split('T')[0];
  
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  const yesterdayStr = yesterday.toISOString().split('T')[0];

  const appointmentsData = [
    {
      bookingId: 'FDC-2026-0001',
      name: 'Ramesh Kumar (Seed Data)',
      phone: '9845012345',
      email: 'ramesh.kumar@seed.com',
      service: 'Dental Implants',
      date: todayStr, // Today (Tuesday)!
      time: '4:00 PM',
      preferredDoctor: 'Dr. Ajila Theresita',
      notes: 'Interested in full mouth implants assessment.',
      status: 'Pending',
      activeSlotKey: `active_${todayStr}_4:00 PM`,
    },
    {
      bookingId: 'FDC-2026-0002',
      name: 'Priya Sharma (Demo)',
      phone: '9734123456',
      email: 'priya.sharma@demo.com',
      service: 'Cosmetic Dentistry',
      date: todayStr, // Today (Tuesday)!
      time: '5:00 PM',
      preferredDoctor: 'Dr. Ajila Theresita',
      notes: 'Wants to discuss veneers and teeth whitening.',
      status: 'Confirmed',
      activeSlotKey: `active_${todayStr}_5:00 PM`,
    },
    {
      bookingId: 'FDC-2026-0003',
      name: 'Michael Gabriel (Seed Data)',
      phone: '9944012345',
      email: 'michael.g@seed.com',
      service: 'Prosthodontics',
      date: yesterdayStr, // Yesterday (Monday)
      time: '4:00 PM',
      preferredDoctor: 'Dr. Ajila Theresita',
      notes: 'Follow-up appointment for crown fitting.',
      status: 'Completed',
      activeSlotKey: `active_${yesterdayStr}_4:00 PM`,
    },
    {
      bookingId: 'FDC-2026-0004',
      name: 'Anitha Reddy (Demo)',
      phone: '9443212345',
      email: 'anitha.reddy@demo.com',
      service: 'General Dentistry',
      date: tomorrowStr, // Tomorrow (Wednesday)
      time: '11:00 AM',
      preferredDoctor: 'Dr. Ajila Theresita',
      notes: 'Routine half-yearly clean-up and scaling.',
      status: 'Pending',
      activeSlotKey: `active_${tomorrowStr}_11:00 AM`,
    },
    {
      bookingId: 'FDC-2026-0005',
      name: 'Subramanian S. (Seed Data)',
      phone: '9442112345',
      email: 'subbu.s@seed.com',
      service: 'Root Canal Treatment',
      date: todayStr, // Today (Tuesday)!
      time: '6:00 PM',
      preferredDoctor: 'Dr. Ajila Theresita',
      notes: 'Severe pain in the lower left molar.',
      status: 'Confirmed',
      activeSlotKey: `active_${todayStr}_6:00 PM`,
    },
    {
      bookingId: 'FDC-2026-0006',
      name: 'Kavin Balaji (Demo)',
      phone: '9845332211',
      email: 'kavin.b@demo.com',
      service: 'Paediatric Dentistry',
      date: tomorrowStr, // Tomorrow (Wednesday)
      time: '12:00 PM',
      preferredDoctor: 'Dr. Ajila Theresita',
      notes: 'First dental checkup for a 5-year-old child.',
      status: 'Pending',
      activeSlotKey: `active_${tomorrowStr}_12:00 PM`,
    },
    {
      bookingId: 'FDC-2026-0007',
      name: 'Renu Selvam (Seed Data)',
      phone: '9442098765',
      email: 'renu.selvam@seed.com',
      service: 'Dental Implants',
      date: yesterdayStr, // Yesterday (Monday)
      time: '11:00 AM',
      preferredDoctor: 'Dr. Ajila Theresita',
      notes: 'Consultation cancelled by patient due to travel.',
      status: 'Cancelled',
      activeSlotKey: null, // Released!
    }
  ];

  const seededAppointments = [];
  for (const apt of appointmentsData) {
    const record = await prisma.appointment.upsert({
      where: { bookingId: apt.bookingId },
      update: apt,
      create: apt,
    });
    seededAppointments.push(record);
  }
  console.log(`Seeded ${seededAppointments.length} appointments.`);

  // 4. Seed Enquiries
  const enquiriesData = [
    {
      enquiryId: 'ENQ-2026-0001',
      name: 'Selvaraj M. (Seed Data)',
      phone: '9876512345',
      email: 'selva.m@seed.com',
      subject: 'Implant Cost Inquiry',
      message: 'Hello, I wanted to know the starting price for a single tooth dental implant. Do you offer EMI options for treatments?',
      status: 'New',
    },
    {
      enquiryId: 'ENQ-2026-0002',
      name: 'Divya Nair (Demo)',
      phone: '9442567890',
      email: 'divya.nair@demo.com',
      subject: 'Consultation Appointment for Kid',
      message: 'Hi, my 4-year-old daughter is complaining of tooth sensitivity. Do you have paediatric specialists available on Saturday afternoons?',
      status: 'In Progress',
    },
    {
      enquiryId: 'ENQ-2026-0003',
      name: 'Harish Babu (Seed Data)',
      phone: '9944123987',
      email: 'harish.babu@seed.com',
      subject: 'Crown replacement question',
      message: 'Hello, my ceramic crown has come loose. Can I come in tomorrow morning around 10 AM to get it re-cemented?',
      status: 'Resolved',
    },
    {
      enquiryId: 'ENQ-2026-0004',
      name: 'Grace Mathews (Demo)',
      phone: '9845098765',
      email: 'grace.m@demo.com',
      subject: 'Membership Plan Inquiry',
      message: 'Good day, I am interested in the Family Plus Membership Plan for 4 members. What are the key document requirements to sign up?',
      status: 'New',
    }
  ];

  const seededEnquiries = [];
  for (const enq of enquiriesData) {
    const record = await prisma.enquiry.upsert({
      where: { enquiryId: enq.enquiryId },
      update: enq,
      create: enq,
    });
    seededEnquiries.push(record);
  }
  console.log(`Seeded ${seededEnquiries.length} enquiries.`);

  // 5. Seed Categories
  const categoriesData = [
    { name: 'Dental Implants', slug: 'dental-implants', description: 'Permanent tooth replacements using titanium implants.' },
    { name: 'Cosmetic Dentistry', slug: 'cosmetic-dentistry', description: 'Enhance the appearance of your smile.' },
    { name: 'Prosthodontics', slug: 'prosthodontics', description: 'Restoration and replacement of teeth.' },
    { name: 'General Dentistry', slug: 'general-dentistry', description: 'Routine cleanings, fillings, and checkups.' },
    { name: 'Paediatric Dentistry', slug: 'paediatric-dentistry', description: 'Specialized dental care for infants and children.' },
    { name: 'Root Canal Treatment', slug: 'root-canal-treatment', description: 'Treating dental nerve infection and relief.' },
    { name: 'Oral Health & Hygiene', slug: 'oral-health-hygiene', description: 'Tips and routines for clean teeth.' },
    { name: 'Preventive Dental Care', slug: 'preventive-dental-care', description: 'Avoiding dental diseases early.' },
    { name: 'Smile Care', slug: 'smile-care', description: 'Daily care for bright, confident smiles.' },
    { name: 'Dental Tips', slug: 'dental-tips', description: 'Helpful recommendations from our clinical staff.' },
    { name: 'Patient Education', slug: 'patient-education', description: 'Informed breakdowns of dental anatomy and procedures.' },
    { name: 'Clinic Updates', slug: 'clinic-updates', description: 'News, announcements, and events from Fiji Dental Care.' }
  ];

  const seededCategories: any[] = [];
  for (const cat of categoriesData) {
    const record = await prisma.category.upsert({
      where: { name: cat.name },
      update: cat,
      create: cat,
    });
    seededCategories.push(record);
  }
  console.log(`Seeded ${seededCategories.length} categories.`);

  // 6. Seed Blog Posts
  const blogPostsData = [
    {
      title: 'Cosmetic Dental Trends in 2026 (Demo)',
      slug: 'cosmetic-dental-trends-2026',
      excerpt: 'Discover the latest advancements in aesthetic dentistry, from ultra-thin ceramic veneers to computerized laser smile designing.',
      content: 'This is a demo article for testing the Blog CMS. Aesthetic dentistry has evolved rapidly. Today, digital impressions and 3D mockups allow patients to preview their smile makeovers before any treatment begins.\n\nWe discuss the materials and durability of modern porcelain veneers. High-quality zirconia crowns and e.max veneers offer biocompatibility and lifelike light reflection. Laser dental whitening now yields optimal shade improvements in a single 45-minute clinical appointment, utilizing controlled photo-active gels that protect outer enamel structure.',
      featuredImage: '/images/veneers after.jpg.jpeg',
      imageAltText: 'Cosmetic Dental Veneers Patient Smile Makeover',
      category: 'Cosmetic Dentistry',
      author: 'Dr. Ajila Theresita',
      status: 'Published',
      featured: true,
      publishedAt: new Date(),
      seoTitle: 'Cosmetic Dental Trends in 2026 | Fiji Dental Care',
      seoDescription: 'Discover the latest advancements in aesthetic dentistry, from ultra-thin ceramic veneers to computerized laser smile designing.',
    },
    {
      title: 'Understanding Dental Implants (Seed Data)',
      slug: 'understanding-dental-implants',
      excerpt: 'A comprehensive guide to permanent tooth replacement using titanium implants, explaining procedure steps and post-op care.',
      content: 'This is a seed data article. Dental implants are widely considered the gold standard for missing teeth replacement.\n\nThe procedure involves placing a biocompatible titanium post in the jawbone, followed by an osteointegration period, and finally restoring with a CAD/CAM zirconia crown. Unlike bridges, implants do not compromise neighboring tooth structures and stimulate natural jawbone density to prevent future recession.',
      featuredImage: '/images/implants after.jpg.jpeg',
      imageAltText: 'Dental Implants Restoration Diagram',
      category: 'Dental Implants',
      author: 'Dr. Ajila Theresita',
      status: 'Published',
      featured: false,
      publishedAt: new Date(),
      seoTitle: 'A Complete Guide to Titanium Dental Implants | Fiji Dental Care',
      seoDescription: 'A comprehensive guide to permanent tooth replacement using titanium implants, explaining procedure steps and post-op care.',
    },
    {
      title: 'Paediatric Care: Preventing Cavities Early (Demo)',
      slug: 'paediatric-care-preventing-cavities',
      excerpt: 'Tips for parents on teaching healthy brushing habits and managing early childhood tooth development.',
      content: 'This is a demo draft article. Children require specialized dental care. Regular visits to a paediatric dentist from age one ensure early detection of decay and help kids build positive associations with clinical visits.\n\nWe look at dental sealants, fluoride treatments, and how to select proper child toothpastes. Starting good oral hygiene before the first permanent tooth erupts lays the foundation for lifelong dental health.',
      featuredImage: '/images/IMG-20260718-WA0021.jpg.jpeg',
      imageAltText: 'Children Brushing Teeth Early Paediatric Care',
      category: 'Paediatric Dentistry',
      author: 'Dr. Ajila Theresita',
      status: 'Draft',
      featured: false,
      publishedAt: null,
      seoTitle: 'Children Cavity Prevention & Paediatric Dentistry | Fiji Dental Care',
      seoDescription: 'Tips for parents on teaching healthy brushing habits and managing early childhood tooth development.',
    }
  ];

  for (const post of blogPostsData) {
    const matchingCat = seededCategories.find(c => c.name === post.category);
    await prisma.blogPost.upsert({
      where: { slug: post.slug },
      update: {
        title: post.title,
        slug: post.slug,
        excerpt: post.excerpt,
        content: post.content,
        featuredImage: post.featuredImage,
        imageAltText: post.imageAltText,
        categoryId: matchingCat ? matchingCat.id : null,
        categoryName: post.category,
        author: post.author,
        status: post.status,
        featured: post.featured,
        publishedAt: post.publishedAt,
        seoTitle: post.seoTitle,
        seoDescription: post.seoDescription,
      },
      create: {
        title: post.title,
        slug: post.slug,
        excerpt: post.excerpt,
        content: post.content,
        featuredImage: post.featuredImage,
        imageAltText: post.imageAltText,
        categoryId: matchingCat ? matchingCat.id : null,
        categoryName: post.category,
        author: post.author,
        status: post.status,
        featured: post.featured,
        publishedAt: post.publishedAt,
        seoTitle: post.seoTitle,
        seoDescription: post.seoDescription,
      },
    });
  }
  console.log(`Seeded ${blogPostsData.length} blog posts.`);

  // 6. Seed Notifications
  const notificationsData = [
    {
      type: 'APPOINTMENT_NEW',
      description: 'New appointment request received from Ramesh Kumar (Seed Data)',
      referenceId: seededAppointments[0]?.id,
      referenceType: 'APPOINTMENT',
      isRead: false,
    },
    {
      type: 'ENQUIRY_NEW',
      description: 'New contact enquiry received from Selvaraj M. (Seed Data)',
      referenceId: seededEnquiries[0]?.id,
      referenceType: 'ENQUIRY',
      isRead: false,
    },
    {
      type: 'APPOINTMENT_CONFIRMED',
      description: 'Appointment confirmed for Priya Sharma (Demo)',
      referenceId: seededAppointments[1]?.id,
      referenceType: 'APPOINTMENT',
      isRead: true,
    },
    {
      type: 'APPOINTMENT_CANCELLED',
      description: 'Appointment request cancelled by Renu Selvam (Seed Data)',
      referenceId: seededAppointments[6]?.id,
      referenceType: 'APPOINTMENT',
      isRead: true,
    },
    {
      type: 'BLOG_PUBLISHED',
      description: 'Blog post published: Cosmetic Dental Trends in 2026 (Demo)',
      referenceId: 'cosmetic-dental-trends-2026',
      referenceType: 'BLOG',
      isRead: false,
    }
  ];

  for (const notif of notificationsData) {
    await prisma.notification.create({
      data: notif,
    });
  }
  console.log(`Seeded ${notificationsData.length} notifications.`);
  console.log('Database seeding successfully completed.');
}

main()
  .catch((e) => {
    console.error('Seed execution error:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
