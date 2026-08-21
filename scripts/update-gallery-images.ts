import { prisma } from '../lib/db';

async function main() {
  console.log('Updating database PageContent for smile gallery cases...');
  const record = await prisma.pageContent.findUnique({
    where: { pageSlug: 'gallery' }
  });

  if (record) {
    const content = JSON.parse(record.content);
    
    // Update items inside the gallery page content
    if (content.items && Array.isArray(content.items)) {
      content.items = content.items.map((item: any) => {
        if (item.title === 'Cosmetic Veneers Makeover' || item.id === 'g1') {
          item.beforeImage = '/images/veneers before.jpg.jpeg';
          item.afterImage = '/images/veneers after.jpg.jpeg';
        } else if (item.title === 'Dental Implant Restoration' || item.id === 'g2') {
          item.beforeImage = '/images/implants before.jpg.jpeg';
          item.afterImage = '/images/implants after.jpg.jpeg';
        } else if (item.title === 'Full Mouth Rehabilitation' || item.id === 'g3') {
          item.beforeImage = '/images/full mouth rehab 2 before.jpg.jpeg';
          item.afterImage = '/images/full mouth rehab 2 after.jpg.jpeg';
        }
        return item;
      });
      
      await prisma.pageContent.update({
        where: { pageSlug: 'gallery' },
        data: {
          content: JSON.stringify(content)
        }
      });
      console.log('Database gallery page content updated successfully!');
    } else {
      console.log('No gallery items found in database record.');
    }
  } else {
    console.log('No database record found for gallery page content.');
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
