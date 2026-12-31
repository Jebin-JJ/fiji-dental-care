import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { isValidDateString, slotStatuses, clinicNow } from '@/lib/booking';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const dateStr = searchParams.get('date');

    if (!isValidDateString(dateStr)) {
      return NextResponse.json({ error: 'Please provide a valid date (YYYY-MM-DD).' }, { status: 400 });
    }

    if (dateStr < clinicNow().date) {
      return NextResponse.json({ error: 'Past dates cannot be booked.' }, { status: 400 });
    }

    // Active bookings for this date (cancelled ones free their slot)
    const activeBookings = await prisma.appointment.findMany({
      where: { date: dateStr, status: { not: 'Cancelled' } },
      select: { time: true },
    });

    const slots = slotStatuses(dateStr, new Set(activeBookings.map((b) => b.time)));

    return NextResponse.json({ date: dateStr, slots });
  } catch (error) {
    console.error('Error fetching availability:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
