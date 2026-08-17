import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { isAuthenticated } from '@/lib/auth-server';
import { runCategorySelfHealingMigration } from '@/lib/db-migrate';

export async function GET() {
  try {
    const auth = await isAuthenticated();
    if (!auth) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    // Run self-healing database check in background
    await runCategorySelfHealingMigration();

    const posts = await prisma.blogPost.findMany({
      orderBy: {
        createdAt: 'desc',
      },
      include: {
        category: true,
      },
    });

    return NextResponse.json({ success: true, posts });
  } catch (error) {
    console.error('[Admin Blog API] GET error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const auth = await isAuthenticated();
    if (!auth) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const data = await request.json();
    const { 
      title, 
      slug, 
      excerpt, 
      content, 
      featuredImage, 
      imageAltText, 
      categoryId, 
      categoryName,
      author, 
      status, 
      featured,
      seoTitle,
      seoDescription,
      publishedAt
    } = data;

    // Validation
    if (!title || !excerpt || !content || !author) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    // Look up categoryId if missing but categoryName is present
    let finalCategoryId = categoryId;
    let finalCategoryName = categoryName;

    if (!finalCategoryId && finalCategoryName) {
      const dbCat = await prisma.category.findUnique({
        where: { name: finalCategoryName },
      });
      if (dbCat) {
        finalCategoryId = dbCat.id;
      }
    }

    if (!finalCategoryId) {
      return NextResponse.json({ error: 'Category is required. Please select or create a valid category.' }, { status: 400 });
    }

    // Retrieve category to set fallback categoryName
    const catRecord = await prisma.category.findUnique({ where: { id: finalCategoryId } });
    if (catRecord) {
      finalCategoryName = catRecord.name;
    }

    // Auto-generate slug if missing
    let finalSlug = slug || title
      .toLowerCase()
      .trim()
      .replace(/[^\w\s-]/g, '')
      .replace(/[\s_-]+/g, '-')
      .replace(/^-+|-+$/g, '');

    // Check slug uniqueness
    const existingPost = await prisma.blogPost.findUnique({
      where: { slug: finalSlug },
    });

    if (existingPost) {
      finalSlug = `${finalSlug}-${Math.random().toString(36).substring(2, 6)}`;
    }

    // Determine publish date based on status
    let finalPublishDate: Date | null = null;
    const currentStatus = status || 'Draft';

    if (currentStatus === 'Published') {
      finalPublishDate = publishedAt ? new Date(publishedAt) : new Date();
    } else if (currentStatus === 'Scheduled') {
      finalPublishDate = publishedAt ? new Date(publishedAt) : new Date(Date.now() + 24 * 60 * 60 * 1000);
    } else {
      finalPublishDate = null;
    }

    const newPost = await prisma.blogPost.create({
      data: {
        title: title.trim(),
        slug: finalSlug,
        excerpt: excerpt.trim(),
        content: content.trim(),
        featuredImage: featuredImage ? featuredImage.trim() : '/images/implants after.jpg.jpeg',
        imageAltText: imageAltText ? imageAltText.trim() : 'Fiji Dental Care Featured Image',
        categoryId: finalCategoryId,
        categoryName: finalCategoryName,
        author: author.trim(),
        status: currentStatus,
        featured: !!featured,
        seoTitle: seoTitle ? seoTitle.trim() : null,
        seoDescription: seoDescription ? seoDescription.trim() : null,
        publishedAt: finalPublishDate,
      },
      include: {
        category: true,
      },
    });

    // Create Notification if published/scheduled
    if (newPost.status === 'Published') {
      await prisma.notification.create({
        data: {
          type: 'BLOG_PUBLISHED',
          description: `Blog post published: ${newPost.title}`,
          referenceId: newPost.slug,
          referenceType: 'BLOG',
        },
      });
    }

    return NextResponse.json({ success: true, post: newPost }, { status: 201 });
  } catch (error) {
    console.error('[Admin Blog API] POST error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
