import { prisma } from '../lib/db';

async function main() {
  console.log('Updating database PageContent for about page...');
  const record = await prisma.pageContent.findUnique({
    where: { pageSlug: 'about' }
  });

  if (record) {
    const content = JSON.parse(record.content);
    content.mainImage = '/images/IMG-20260718-WA0019.jpg.jpeg';
    
    await prisma.pageContent.update({
      where: { pageSlug: 'about' },
      data: {
        content: JSON.stringify(content)
      }
    });
    console.log('Database updated successfully! About mainImage set to /images/IMG-20260718-WA0019.jpg.jpeg');
  } else {
    console.log('No database record found for about page content.');
  }
}

main()
  .catch((e) => {
    console.error('Error updating database:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
