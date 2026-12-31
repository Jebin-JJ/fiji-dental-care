import { PrismaClient } from '@prisma/client';
import { cmsPages } from '../lib/cms-schema';
import { globalSettingsDefaults } from '../lib/cms-defaults';

const prisma = new PrismaClient();

// Creates any missing CMS records with default copy. Never overwrites existing
// records, so it is safe to re-run without losing edits made in the admin panel.
async function main() {
  console.log('Seeding website content (missing pages only)...');

  for (const page of cmsPages) {
    const existing = await prisma.pageContent.findUnique({ where: { pageSlug: page.slug } });
    if (existing) {
      console.log(`  ${page.slug}: already exists, kept`);
      continue;
    }
    await prisma.pageContent.create({
      data: { pageSlug: page.slug, content: JSON.stringify(page.defaults) },
    });
    console.log(`  ${page.slug}: created`);
  }

  const existingSettings = await prisma.globalSettings.findFirst();
  if (!existingSettings) {
    await prisma.globalSettings.create({ data: globalSettingsDefaults });
    console.log('  global settings: created');
  } else {
    console.log('  global settings: already exist, kept');
  }

  console.log('Done.');
}

main()
  .catch((e) => {
    console.error('Seeding error:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
