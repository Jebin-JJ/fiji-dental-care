import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { isAuthenticated } from '@/lib/auth-server';

export async function GET(request: Request) {
  const isAuth = await isAuthenticated();
  if (!isAuth) {
    return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
  }
  try {
    const offers = await prisma.offerPopup.findMany({
      orderBy: { createdAt: 'desc' }
    });
    return NextResponse.json({ success: true, offers });
  } catch (err) {
    return NextResponse.json({ success: false, error: 'Failed to fetch offers' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  const isAuth = await isAuthenticated();
  if (!isAuth) {
    return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
  }
  try {
    const data = await request.json();
    
    // If setting active, deactivate others
    if (data.isActive) {
      await prisma.offerPopup.updateMany({
        where: { isActive: true },
        data: { isActive: false }
      });
    }

    const offer = await prisma.offerPopup.create({
      data: {
        title: data.title,
        description: data.description || null,
        offerText: data.offerText || null,
        imageUrl: data.imageUrl || null,
        imageAlt: data.imageAlt || null,
        buttonText: data.buttonText || null,
        buttonUrl: data.buttonUrl || null,
        isActive: data.isActive || false,
        startDate: data.startDate ? new Date(data.startDate) : null,
        endDate: data.endDate ? new Date(data.endDate) : null,
      }
    });

    return NextResponse.json({ success: true, offer });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ success: false, error: 'Failed to create offer' }, { status: 500 });
  }
}
