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
    const appointment = await prisma.appointment.findUnique({
      where: { id },
    });

    if (!appointment) {
      return NextResponse.json({ error: 'Appointment not found' }, { status: 404 });
    }

    return NextResponse.json({ success: true, appointment });
  } catch (error) {
    console.error('[Admin appointment API] GET error:', error);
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
    const { status } = data;

    const validStatuses = ['Pending', 'Confirmed', 'Completed', 'Cancelled'];
    if (!status || !validStatuses.includes(status)) {
      return NextResponse.json({ error: 'Invalid status value' }, { status: 400 });
    }

    // IDOR protection: Verify record exists
    const existing = await prisma.appointment.findUnique({
      where: { id },
    });
    if (!existing) {
      return NextResponse.json({ error: 'Appointment not found' }, { status: 404 });
    }

    let activeSlotKey = existing.activeSlotKey;
    if (status === 'Cancelled') {
      activeSlotKey = null;
    } else if (existing.status === 'Cancelled') {
      // Reactivating from cancelled state: check if slot is already occupied
      const slotStr = `active_${existing.date}_${existing.time}`;
      const conflict = await prisma.appointment.findFirst({
        where: {
          activeSlotKey: slotStr,
          id: { not: id }
        }
      });
      if (conflict) {
        return NextResponse.json(
          { error: `Cannot reactivate this appointment. The slot on ${existing.date} at ${existing.time} is already booked by another patient.` },
          { status: 409 }
        );
      }
      activeSlotKey = slotStr;
    }

    const updated = await prisma.appointment.update({
      where: { id },
      data: { 
        status,
        activeSlotKey
      },
    });

    // Create notifications on confirm or cancel transitions
    if (status !== existing.status) {
      if (status === 'Confirmed') {
        await prisma.notification.create({
          data: {
            type: 'APPOINTMENT_CONFIRMED',
            description: `Appointment confirmed for ${updated.name}`,
            referenceId: updated.id,
            referenceType: 'APPOINTMENT',
          },
        });
      } else if (status === 'Cancelled') {
        await prisma.notification.create({
          data: {
            type: 'APPOINTMENT_CANCELLED',
            description: `Appointment cancelled for ${updated.name}`,
            referenceId: updated.id,
            referenceType: 'APPOINTMENT',
          },
        });
      }
    }

    return NextResponse.json({ success: true, appointment: updated });
  } catch (error: any) {
    console.error('[Admin appointment API] PATCH error:', error);
    if (error.code === 'P2002') {
      return NextResponse.json(
        { error: 'Conflict: This slot is already booked by another active appointment.' },
        { status: 409 }
      );
    }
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

    // IDOR protection: Verify record exists
    const existing = await prisma.appointment.findUnique({
      where: { id },
    });
    if (!existing) {
      return NextResponse.json({ error: 'Appointment not found' }, { status: 404 });
    }

    await prisma.appointment.delete({
      where: { id },
    });

    return NextResponse.json({ success: true, message: 'Appointment deleted successfully' });
  } catch (error) {
    console.error('[Admin appointment API] DELETE error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
