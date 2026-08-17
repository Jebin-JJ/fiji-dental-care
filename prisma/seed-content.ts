import { PrismaClient } from '@prisma/client';
import { cmsDefaults } from '../lib/cms-defaults';
import { services, galleryCases } from '../lib/db';

const prisma = new PrismaClient();

async function main() {
  console.log('Running Content Migration & Seeding...');

  // Merge static arrays from db.ts into our page content configurations
  const pageData: Record<string, any> = {
    ...cmsDefaults,
    services: {
      ...cmsDefaults.services,
      items: services
    },
    gallery: {
      ...cmsDefaults.gallery,
      items: galleryCases
    },
    membership: {
      ...cmsDefaults.membership,
      categories: [
        {
          name: "Individual Plan",
          desc: "Designed for single adults who want consistent, affordable dental care — covering routine visits with discounts on additional treatments as needed."
        },
        {
          name: "Family Plan",
          desc: "Covers multiple family members under a single membership, making it easier to keep everyone — from young children to parents — on track with regular dental care, at a better combined value than individual memberships."
        },
        {
          name: "Senior Plan",
          desc: "Tailored for older adults, with an emphasis on treatments commonly needed later in life — such as dentures, crowns, and gum care — alongside routine preventive visits."
        }
      ],
      tiers: [
        {
          name: "Basic",
          discount: "10%",
          bestFor: "Patients who want essential preventive care with modest savings"
        },
        {
          name: "Standard",
          discount: "15%",
          bestFor: "Patients who visit regularly and want broader treatment coverage",
          popular: true
        },
        {
          name: "Premium",
          discount: "20%",
          bestFor: "Patients seeking maximum savings, including on advanced treatments like implants and cosmetic work"
        }
      ]
    }
  };

  // Seed PageContent
  for (const [slug, data] of Object.entries(pageData)) {
    if (slug === 'global') continue; // global settings seeded separately
    
    console.log(`Upserting page content for: ${slug}`);
    await prisma.pageContent.upsert({
      where: { pageSlug: slug },
      update: {
        content: JSON.stringify(data)
      },
      create: {
        pageSlug: slug,
        content: JSON.stringify(data)
      }
    });
  }

  // Seed GlobalSettings
  const existingSettings = await prisma.globalSettings.findFirst();
  if (!existingSettings) {
    console.log('Seeding default Global Settings...');
    await prisma.globalSettings.create({
      data: cmsDefaults.global
    });
  } else {
    console.log('Global Settings already seeded, updating to match initial defaults...');
    await prisma.globalSettings.update({
      where: { id: existingSettings.id },
      data: cmsDefaults.global
    });
  }

  console.log('Content migration and seeding completed successfully!');
}

main()
  .catch((e) => {
    console.error('Seeding error:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
