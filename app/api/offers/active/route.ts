import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const now = new Date();
    const activeOffer = await prisma.offerPopup.findFirst({
      where: {
        isActive: true,
        OR: [
          { startDate: null, endDate: null },
          { startDate: { lte: now }, endDate: null },
          { startDate: null, endDate: { gte: now } },
          { startDate: { lte: now }, endDate: { gte: now } }
        ]
      },
      orderBy: { updatedAt: 'desc' }
    });

    if (!activeOffer) {
      return NextResponse.json({ success: true, offer: null });
    }

    return NextResponse.json({ success: true, offer: activeOffer });
  } catch (error) {
    console.error('Error fetching active offer:', error);
    return NextResponse.json({ success: false, error: 'Failed to fetch active offer' }, { status: 500 });
  }
}
