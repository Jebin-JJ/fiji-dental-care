import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { isAuthenticated } from '@/lib/auth-server';
import { cmsDefaults } from '@/lib/cms-defaults';

interface RouteContext {
  params: Promise<{ slug: string }>;
}

export async function GET(request: Request, context: RouteContext) {
  const { slug } = await context.params;
  try {
    const pageContent = await prisma.pageContent.findUnique({
      where: { pageSlug: slug }
    });
    const content = pageContent ? JSON.parse(pageContent.content) : (cmsDefaults[slug] || null);
    return NextResponse.json({ success: true, content });
  } catch (err) {
    return NextResponse.json({ success: false, error: 'Failed' }, { status: 500 });
  }
}

export async function PUT(request: Request, context: RouteContext) {
  const isAuth = await isAuthenticated();
  if (!isAuth) {
    return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
  }
  const { slug } = await context.params;
  try {
    const data = await request.json();
    const contentString = JSON.stringify(data);

    const pageContent = await prisma.pageContent.upsert({
      where: { pageSlug: slug },
      update: { content: contentString },
      create: { pageSlug: slug, content: contentString }
    });

    return NextResponse.json({ success: true, pageContent });
  } catch (err) {
    return NextResponse.json({ success: false, error: 'Failed' }, { status: 500 });
  }
}
