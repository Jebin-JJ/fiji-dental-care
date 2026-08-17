import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { isAuthenticated } from '@/lib/auth-server';

interface RouteContext {
  params: Promise<{ id: string }>;
}

export async function GET(request: Request, { params }: RouteContext) {
  try {
    const auth = await isAuthenticated();
    if (!auth) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { id } = await params;
    const post = await prisma.blogPost.findUnique({
      where: { id },
      include: {
        category: true,
      },
    });

    if (!post) {
      return NextResponse.json({ error: 'Blog post not found' }, { status: 404 });
    }

    return NextResponse.json({ success: true, post });
  } catch (error) {
    console.error('[Admin Blog Detail API] GET error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

export async function PATCH(request: Request, { params }: RouteContext) {
  try {
    const auth = await isAuthenticated();
    if (!auth) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { id } = await params;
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

    // Check existence
    const existingPost = await prisma.blogPost.findUnique({
      where: { id },
    });

    if (!existingPost) {
      return NextResponse.json({ error: 'Blog post not found' }, { status: 404 });
    }

    // Slug unique validation if changed
    let finalSlug = existingPost.slug;
    if (slug && slug !== existingPost.slug) {
      const slugClash = await prisma.blogPost.findFirst({
        where: {
          slug,
          id: { not: id },
        },
      });
      if (slugClash) {
        return NextResponse.json({ error: 'Slug is already in use by another article' }, { status: 400 });
      }
      finalSlug = slug;
    }

    const wasPublished = existingPost.status === 'Published';
    const isPublishingNow = status === 'Published' && !wasPublished;

    // Resolve categoryName if categoryId changed
    const finalCategoryId = categoryId !== undefined ? categoryId : existingPost.categoryId;
    let finalCategoryName = categoryName !== undefined ? categoryName : existingPost.categoryName;

    if (categoryId !== undefined && categoryId !== existingPost.categoryId && categoryId !== null) {
      const catRecord = await prisma.category.findUnique({ where: { id: categoryId } });
      if (catRecord) {
        finalCategoryName = catRecord.name;
      }
    }

    // Resolve publishedAt transitions
    let finalPublishDate = existingPost.publishedAt;
    if (status !== undefined) {
      if (status === 'Published') {
        finalPublishDate = publishedAt ? new Date(publishedAt) : (existingPost.publishedAt || new Date());
      } else if (status === 'Scheduled') {
        finalPublishDate = publishedAt ? new Date(publishedAt) : (existingPost.publishedAt || new Date(Date.now() + 24 * 60 * 60 * 1000));
      } else {
        finalPublishDate = null;
      }
    } else if (publishedAt !== undefined) {
      finalPublishDate = publishedAt ? new Date(publishedAt) : null;
    }

    const updatedPost = await prisma.blogPost.update({
      where: { id },
      data: {
        title: title !== undefined ? title.trim() : existingPost.title,
        slug: finalSlug,
        excerpt: excerpt !== undefined ? excerpt.trim() : existingPost.excerpt,
        content: content !== undefined ? content.trim() : existingPost.content,
        featuredImage: featuredImage !== undefined ? featuredImage.trim() : existingPost.featuredImage,
        imageAltText: imageAltText !== undefined ? imageAltText.trim() : existingPost.imageAltText,
        categoryId: finalCategoryId,
        categoryName: finalCategoryName,
        author: author !== undefined ? author.trim() : existingPost.author,
        status: status !== undefined ? status : existingPost.status,
        featured: featured !== undefined ? !!featured : existingPost.featured,
        seoTitle: seoTitle !== undefined ? (seoTitle ? seoTitle.trim() : null) : existingPost.seoTitle,
        seoDescription: seoDescription !== undefined ? (seoDescription ? seoDescription.trim() : null) : existingPost.seoDescription,
        publishedAt: finalPublishDate,
      },
      include: {
        category: true,
      },
    });

    // Create Notification if transition to published
    if (isPublishingNow) {
      await prisma.notification.create({
        data: {
          type: 'BLOG_PUBLISHED',
          description: `Blog post published: ${updatedPost.title}`,
          referenceId: updatedPost.slug,
          referenceType: 'BLOG',
        },
      });
    }

    return NextResponse.json({ success: true, post: updatedPost });
  } catch (error) {
    console.error('[Admin Blog Detail API] PATCH error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

export async function DELETE(request: Request, { params }: RouteContext) {
  try {
    const auth = await isAuthenticated();
    if (!auth) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { id } = await params;

    const existingPost = await prisma.blogPost.findUnique({
      where: { id },
    });

    if (!existingPost) {
      return NextResponse.json({ error: 'Blog post not found' }, { status: 404 });
    }

    await prisma.blogPost.delete({
      where: { id },
    });

    return NextResponse.json({ success: true, message: 'Blog post deleted successfully' });
  } catch (error) {
    console.error('[Admin Blog Detail API] DELETE error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
