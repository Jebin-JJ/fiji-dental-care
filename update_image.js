const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function run() {
  const page = await prisma.pageContent.findUnique({where: {pageSlug: 'home'}});
  if (page) {
    let content = JSON.parse(page.content);
    content.heroImageUrl = '/images/fifi_dental_transparent.webp';
    await prisma.pageContent.update({
      where: {pageSlug: 'home'},
      data: {content: JSON.stringify(content)}
    });
    console.log('Updated db PageContent');
  }

  const settings = await prisma.globalSettings.findFirst();
  if (settings && (settings.logoUrl.includes('fifi dental') || settings.logoUrl.includes('IMG'))) {
    await prisma.globalSettings.update({
      where: {id: settings.id},
      data: {logoUrl: '/images/fifi_dental_transparent.webp'}
    });
    console.log('Updated db GlobalSettings');
  }
}

run().catch(console.error).finally(()=>prisma.$disconnect());
