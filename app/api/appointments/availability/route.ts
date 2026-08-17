import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const dateStr = searchParams.get('date');

    if (!dateStr) {
      return NextResponse.json({ error: 'Date query parameter is required' }, { status: 400 });
    }

    // Basic date format validation (YYYY-MM-DD)
    const dateRegex = /^\d{4}-\d{2}-\d{2}$/;
    if (!dateRegex.test(dateStr)) {
      return NextResponse.json({ error: 'Date must be in YYYY-MM-DD format' }, { status: 400 });
    }

    const dateObj = new Date(dateStr);
    if (isNaN(dateObj.getTime())) {
      return NextResponse.json({ error: 'Invalid date value' }, { status: 400 });
    }

    // Determine day of the week (0 = Sunday, 1 = Monday, 2 = Tuesday, etc.)
    const day = dateObj.getDay();

    // Define allowed slots based on weekday
    let allowedSlots: string[] = [];
    if (day === 0) {
      // Sunday: Clinic Closed
      allowedSlots = [];
    } else if (day === 2) {
      // Tuesday: 4:00 PM, 5:00 PM, 6:00 PM
      allowedSlots = ['4:00 PM', '5:00 PM', '6:00 PM'];
    } else {
      // Monday, Wednesday, Thursday, Friday, Saturday
      allowedSlots = ['11:00 AM', '12:00 PM', '4:00 PM', '5:00 PM', '6:00 PM'];
    }

    // Fetch active bookings for this date (status !== 'Cancelled')
    const activeBookings = await prisma.appointment.findMany({
      where: {
        date: dateStr,
        status: { not: 'Cancelled' }
      },
      select: {
        time: true
      }
    });

    const bookedTimes = new Set(activeBookings.map(b => b.time));

    const slots = allowedSlots.map(time => ({
      time,
      available: !bookedTimes.has(time)
    }));

    return NextResponse.json({
      date: dateStr,
      closed: day === 0,
      slots
    });

  } catch (error: any) {
    console.error('Error fetching availability:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
