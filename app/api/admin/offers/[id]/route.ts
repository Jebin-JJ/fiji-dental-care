import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { isAuthenticated } from '@/lib/auth-server';
import { parseOfferInput } from '@/lib/offer-input';

interface RouteContext {
  params: Promise<{ id: string }>;
}

const unauthorized = () => NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
const notFound = () => NextResponse.json({ success: false, error: 'Offer not found' }, { status: 404 });

export async function GET(_request: Request, context: RouteContext) {
  if (!(await isAuthenticated())) return unauthorized();
  const { id } = await context.params;
  try {
    const offer = await prisma.offerPopup.findUnique({ where: { id } });
    if (!offer) return notFound();
    return NextResponse.json({ success: true, offer });
  } catch (err) {
    console.error('[Admin Offer API] GET error:', err);
    return NextResponse.json({ success: false, error: 'Failed to load offer' }, { status: 500 });
  }
}

// Partial update: only the fields sent are changed.
export async function PUT(request: Request, context: RouteContext) {
  if (!(await isAuthenticated())) return unauthorized();
  const { id } = await context.params;
  try {
    const existing = await prisma.offerPopup.findUnique({ where: { id } });
    if (!existing) return notFound();

    const parsed = parseOfferInput(await request.json().catch(() => null), 'update', existing);
    if ('error' in parsed) return NextResponse.json({ success: false, error: parsed.error }, { status: 400 });

    const offer = await prisma.$transaction(async (tx) => {
      if (parsed.data.isActive) {
        await tx.offerPopup.updateMany({ where: { isActive: true, id: { not: id } }, data: { isActive: false } });
      }
      return tx.offerPopup.update({ where: { id }, data: parsed.data });
    });

    return NextResponse.json({ success: true, offer });
  } catch (err) {
    console.error('[Admin Offer API] PUT error:', err);
    return NextResponse.json({ success: false, error: 'Failed to update offer' }, { status: 500 });
  }
}

export async function DELETE(_request: Request, context: RouteContext) {
  if (!(await isAuthenticated())) return unauthorized();
  const { id } = await context.params;
  try {
    const existing = await prisma.offerPopup.findUnique({ where: { id }, select: { id: true } });
    if (!existing) return notFound();
    await prisma.offerPopup.delete({ where: { id } });
    return NextResponse.json({ success: true });
  } catch (err) {
    console.error('[Admin Offer API] DELETE error:', err);
    return NextResponse.json({ success: false, error: 'Failed to delete offer' }, { status: 500 });
  }
}
