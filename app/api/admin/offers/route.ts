import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { isAuthenticated } from '@/lib/auth-server';
import { parseOfferInput } from '@/lib/offer-input';

export async function GET() {
  if (!(await isAuthenticated())) {
    return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
  }
  try {
    const offers = await prisma.offerPopup.findMany({ orderBy: { createdAt: 'desc' } });
    return NextResponse.json({ success: true, offers });
  } catch (err) {
    console.error('[Admin Offers API] GET error:', err);
    return NextResponse.json({ success: false, error: 'Failed to fetch offers' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  if (!(await isAuthenticated())) {
    return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
  }
  try {
    const parsed = parseOfferInput(await request.json().catch(() => null), 'create');
    if ('error' in parsed) return NextResponse.json({ success: false, error: parsed.error }, { status: 400 });

    // Only one popup is shown at a time: activating this one switches the others off.
    const offer = await prisma.$transaction(async (tx) => {
      if (parsed.data.isActive) {
        await tx.offerPopup.updateMany({ where: { isActive: true }, data: { isActive: false } });
      }
      return tx.offerPopup.create({ data: { ...parsed.data, title: parsed.data.title! } });
    });

    return NextResponse.json({ success: true, offer }, { status: 201 });
  } catch (err) {
    console.error('[Admin Offers API] POST error:', err);
    return NextResponse.json({ success: false, error: 'Failed to create offer' }, { status: 500 });
  }
}
