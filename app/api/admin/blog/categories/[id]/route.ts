import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { isAuthenticated } from '@/lib/auth-server';

interface RouteContext {
  params: Promise<{ id: string }>;
}

export async function PUT(request: Request, { params }: RouteContext) {
  try {
    const auth = await isAuthenticated();
    if (!auth) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { id } = await params;
    const data = await request.json();
    const name = data.name?.trim();
    const description = data.description?.trim() || null;

    if (!name) {
      return NextResponse.json({ error: 'Category name is required' }, { status: 400 });
    }

    // Check existence
    const existing = await prisma.category.findUnique({
      where: { id },
    });

    if (!existing) {
      return NextResponse.json({ error: 'Category not found' }, { status: 404 });
    }

    // Duplicate check if changed
    if (name.toLowerCase() !== existing.name.toLowerCase()) {
      const duplicate = await prisma.category.findFirst({
        where: {
          name: { equals: name },
          id: { not: id },
        },
      });

      if (duplicate) {
        return NextResponse.json({ error: 'A category with this name already exists' }, { status: 400 });
      }
    }

    // Generate slug
    let slug = name
      .toLowerCase()
      .trim()
      .replace(/[^\w\s-]/g, '')
      .replace(/[\s_-]+/g, '-')
      .replace(/^-+|-+$/g, '');

    if (!slug) slug = 'category';

    let finalSlug = slug;
    if (slug !== existing.slug) {
      const slugClash = await prisma.category.findFirst({
        where: {
          slug,
          id: { not: id },
        },
      });
      if (slugClash) {
        finalSlug = `${slug}-${Math.random().toString(36).substring(2, 6)}`;
      }
    }

    const updated = await prisma.category.update({
      where: { id },
      data: {
        name,
        slug: finalSlug,
        description,
      },
    });

    return NextResponse.json({ success: true, category: updated });
  } catch (error) {
    console.error('[Admin Category detail API] PUT error:', error);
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

    // Check existence and include post count
    const category = await prisma.category.findUnique({
      where: { id },
      include: {
        _count: {
          select: { blogPosts: true },
        },
      },
    });

    if (!category) {
      return NextResponse.json({ error: 'Category not found' }, { status: 404 });
    }

    // If category has posts, block deletion and show custom warning
    if (category._count.blogPosts > 0) {
      return NextResponse.json({
        error: 'This category is currently used by blog posts. Please reassign these posts before deleting the category.'
      }, { status: 400 });
    }

    await prisma.category.delete({
      where: { id },
    });

    return NextResponse.json({ success: true, message: 'Category deleted successfully' });
  } catch (error) {
    console.error('[Admin Category detail API] DELETE error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
