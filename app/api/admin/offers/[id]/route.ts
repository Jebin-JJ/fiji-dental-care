import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { isAuthenticated } from '@/lib/auth-server';

interface RouteContext {
  params: Promise<{ id: string }>;
}

export async function GET(request: Request, context: RouteContext) {
  const isAuth = await isAuthenticated();
  if (!isAuth) {
    return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
  }
  const { id } = await context.params;
  try {
    const offer = await prisma.offerPopup.findUnique({ where: { id } });
    if (!offer) return NextResponse.json({ success: false, error: 'Not found' }, { status: 404 });
    return NextResponse.json({ success: true, offer });
  } catch (err) {
    return NextResponse.json({ success: false, error: 'Failed' }, { status: 500 });
  }
}

export async function PUT(request: Request, context: RouteContext) {
  const isAuth = await isAuthenticated();
  if (!isAuth) {
    return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
  }
  const { id } = await context.params;
  try {
    const data = await request.json();

    if (data.isActive) {
      await prisma.offerPopup.updateMany({
        where: { isActive: true, id: { not: id } },
        data: { isActive: false }
      });
    }

    const offer = await prisma.offerPopup.update({
      where: { id },
      data: {
        title: data.title,
        description: data.description || null,
        offerText: data.offerText || null,
        imageUrl: data.imageUrl || null,
        imageAlt: data.imageAlt || null,
        buttonText: data.buttonText || null,
        buttonUrl: data.buttonUrl || null,
        isActive: data.isActive !== undefined ? data.isActive : false,
        startDate: data.startDate ? new Date(data.startDate) : null,
        endDate: data.endDate ? new Date(data.endDate) : null,
      }
    });

    return NextResponse.json({ success: true, offer });
  } catch (err) {
    return NextResponse.json({ success: false, error: 'Failed to update' }, { status: 500 });
  }
}

export async function DELETE(request: Request, context: RouteContext) {
  const isAuth = await isAuthenticated();
  if (!isAuth) {
    return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
  }
  const { id } = await context.params;
  try {
    await prisma.offerPopup.delete({ where: { id } });
    return NextResponse.json({ success: true });
  } catch (err) {
    return NextResponse.json({ success: false, error: 'Failed to delete' }, { status: 500 });
  }
}
