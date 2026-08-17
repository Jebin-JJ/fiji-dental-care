import { prisma } from './db';

export async function runCategorySelfHealingMigration() {
  try {
    // 1. Fetch all blog posts lacking categoryId
    const unlinkedPosts = await prisma.blogPost.findMany({
      where: {
        categoryId: null,
      },
    });

    if (unlinkedPosts.length === 0) return;

    console.log(`[Self-Healing Migration] Found ${unlinkedPosts.length} posts lacking categoryId. Resolving...`);

    for (const post of unlinkedPosts) {
      // Find or create category based on categoryName (or fallback to 'General Dentistry')
      const catName = post.categoryName || 'General Dentistry';
      let category = await prisma.category.findUnique({
        where: { name: catName },
      });

      if (!category) {
        // Generate unique slug
        let slug = catName
          .toLowerCase()
          .trim()
          .replace(/[^\w\s-]/g, '')
          .replace(/[\s_-]+/g, '-')
          .replace(/^-+|-+$/g, '');

        if (!slug) slug = 'general-dentistry';

        // Check if slug clash exists
        const slugClash = await prisma.category.findUnique({ where: { slug } });
        const finalSlug = slugClash ? `${slug}-${Math.random().toString(36).substring(2, 6)}` : slug;

        category = await prisma.category.create({
          data: {
            name: catName,
            slug: finalSlug,
            description: `Auto-generated category for ${catName}`,
          },
        });
        console.log(`[Self-Healing Migration] Created Category record for: "${catName}" (Slug: ${finalSlug})`);
      }

      // Link post to Category
      await prisma.blogPost.update({
        where: { id: post.id },
        data: {
          categoryId: category.id,
          categoryName: catName, // preserve string fallback
        },
      });
    }

    console.log(`[Self-Healing Migration] Successfully migrated and linked ${unlinkedPosts.length} posts to Categories!`);
  } catch (error) {
    console.error('[Self-Healing Migration] Error running auto-migration:', error);
  }
}
