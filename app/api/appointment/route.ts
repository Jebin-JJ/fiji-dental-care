import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';

export async function POST(request: Request) {
  try {
    const data = await request.json();

    // Server-side validation
    if (!data.name || !data.phone || !data.email || !data.service || !data.date || !data.timeSlot) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Phone format validation (simple 10-digit or general phone check)
    const phoneClean = data.phone.replace(/\D/g, '');
    if (phoneClean.length < 10) {
      return NextResponse.json(
        { error: 'Please enter a valid 10-digit mobile number' },
        { status: 400 }
      );
    }

    // Email format validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(data.email)) {
      return NextResponse.json(
        { error: 'Please enter a valid email address' },
        { status: 400 }
      );
    }

    // Parse input date in local timezone
    const inputDate = new Date(`${data.date}T00:00:00`);
    if (isNaN(inputDate.getTime())) {
      return NextResponse.json(
        { error: 'Invalid date format' },
        { status: 400 }
      );
    }

    // Validate that selected date is not in the past
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    if (inputDate < today) {
      return NextResponse.json(
        { error: 'Past dates are not allowed. Please select a future date.' },
        { status: 400 }
      );
    }

    // Validate weekday is not Sunday (day = 0)
    const dayOfWeek = inputDate.getDay();
    if (dayOfWeek === 0) {
      return NextResponse.json(
        { error: 'Sundays are not allowed (Clinic Closed).' },
        { status: 400 }
      );
    }

    // Validate selected time is an allowed slot for the weekday
    const allowedSlots = dayOfWeek === 2 
      ? ['4:00 PM', '5:00 PM', '6:00 PM']
      : ['11:00 AM', '12:00 PM', '4:00 PM', '5:00 PM', '6:00 PM'];
    if (!allowedSlots.includes(data.timeSlot)) {
      return NextResponse.json(
        { error: 'Invalid or unavailable time slot for this day.' },
        { status: 400 }
      );
    }

    // Check if slot is already booked (status not Cancelled)
    const existingActive = await prisma.appointment.findFirst({
      where: {
        date: data.date,
        time: data.timeSlot,
        status: { not: 'Cancelled' }
      }
    });
    if (existingActive) {
      return NextResponse.json(
        { error: 'This appointment slot has just been booked. Please select another available time.' },
        { status: 409 }
      );
    }

    const currentYear = new Date().getFullYear();
    let bookingId = '';
    let appointment = null;
    let retries = 0;
    const maxRetries = 10;

    // Concurrency handling for sequential booking IDs and atomic checks
    while (retries < maxRetries) {
      try {
        const count = await prisma.appointment.count({
          where: {
            bookingId: {
              startsWith: `FDC-${currentYear}-`,
            },
          },
        });
        
        bookingId = `FDC-${currentYear}-${String(count + 1 + retries).padStart(4, '0')}`;

        // Attempt to write to database
        appointment = await prisma.appointment.create({
          data: {
            bookingId,
            name: data.name.trim(),
            phone: data.phone.trim(),
            email: data.email.trim().toLowerCase(),
            service: data.service,
            date: data.date,
            time: data.timeSlot,
            preferredDoctor: data.doctor || 'Dr. Ajila Theresita',
            notes: data.notes ? data.notes.trim() : null,
            status: 'Pending',
            activeSlotKey: `active_${data.date}_${data.timeSlot}`
          },
        });
        
        // Dispatch admin notification
        await prisma.notification.create({
          data: {
            type: 'APPOINTMENT_NEW',
            description: `New appointment request received from ${appointment.name}`,
            referenceId: appointment.id,
            referenceType: 'APPOINTMENT',
          },
        });
        break; // Success, exit retry loop
      } catch (err: any) {
        if (err.code === 'P2002') {
          const target = err.meta?.target || [];
          const targetArray = Array.isArray(target) ? target : [target];
          
          // If activeSlotKey clashing, immediately throw 409 conflict
          if (targetArray.some((t: any) => String(t).includes('activeSlotKey'))) {
            return NextResponse.json(
              { error: 'This appointment slot has just been booked. Please select another available time.' },
              { status: 409 }
            );
          }
          
          // If bookingId clashing, we retry
          if (targetArray.some((t: any) => String(t).includes('bookingId')) && retries < maxRetries - 1) {
            retries++;
            continue;
          }
        }
        throw err; // Re-throw if other error or retries exhausted
      }
    }

    console.log('[Fiji Dental API] Appointment successfully persisted:', bookingId);

    return NextResponse.json(
      { 
        success: true, 
        message: 'Appointment request received successfully', 
        appointmentId: bookingId,
        appointment
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('[Fiji Dental API] Error processing appointment:', error);
    return NextResponse.json(
      { error: 'Internal Server Error' },
      { status: 500 }
    );
  }
}
