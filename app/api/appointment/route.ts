import { NextResponse } from 'next/server';
import { prisma, services, doctor } from '@/lib/db';
import { isValidDateString, slotStatuses } from '@/lib/booking';
import { rateLimit, clientIp } from '@/lib/rate-limit';
import { sendAppointmentEmails } from '@/lib/email/send';
import { EMAIL_RE } from '@/lib/email/settings';

// Remove control characters (keeps newlines/tabs in free text) and trim.
const clean = (v: unknown, keepNewlines = false) => {
  if (typeof v !== 'string') return '';
  const pattern = keepNewlines ? /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g : /[\u0000-\u001F\u007F]/g;
  return v.replace(pattern, keepNewlines ? '' : ' ').trim();
};

export async function POST(request: Request) {
  try {
    // Abuse protection: at most 5 booking attempts per IP every 10 minutes.
    const limit = rateLimit(`appointment:${clientIp(request)}`, 5, 10 * 60 * 1000);
    if (!limit.ok) {
      return NextResponse.json(
        { error: 'Too many booking attempts. Please wait a few minutes, or call the clinic.' },
        { status: 429, headers: { 'Retry-After': String(limit.retryAfterSec) } },
      );
    }

    let body: unknown;
    try {
      body = await request.json();
    } catch {
      return NextResponse.json({ error: 'Invalid request.' }, { status: 400 });
    }
    if (!body || typeof body !== 'object') {
      return NextResponse.json({ error: 'Invalid request.' }, { status: 400 });
    }
    const raw = body as Record<string, unknown>;

    // Honeypot: a hidden field real visitors never fill in. Bots that do get a
    // normal-looking response, but nothing is saved or emailed.
    if (clean(raw.website)) {
      return NextResponse.json({ success: true, message: 'Appointment request received successfully', appointmentId: '' }, { status: 201 });
    }

    const data = {
      name: clean(raw.name).replace(/\s+/g, ' '),
      phone: clean(raw.phone).replace(/[\s-]/g, ''),
      email: clean(raw.email).toLowerCase(),
      service: clean(raw.service),
      date: clean(raw.date),
      timeSlot: clean(raw.timeSlot),
      notes: clean(raw.notes, true),
    };

    if (!data.name || !data.phone || !data.email || !data.service || !data.date || !data.timeSlot) {
      return NextResponse.json({ error: 'Please fill in all required fields.' }, { status: 400 });
    }
    if (data.name.length > 100) {
      return NextResponse.json({ error: 'Name is too long.' }, { status: 400 });
    }
    if (data.name.length < 2 || !/\p{L}/u.test(data.name) || /[<>{}]/.test(data.name)) {
      return NextResponse.json({ error: 'Please enter your full name.' }, { status: 400 });
    }
    // Indian mobile: 10 digits, optional +91 / 0 prefix
    const phoneDigits = data.phone.replace(/^(\+91|0)/, '');
    if (!/^[6-9]\d{9}$/.test(phoneDigits)) {
      return NextResponse.json({ error: 'Please enter a valid 10-digit mobile number.' }, { status: 400 });
    }
    data.phone = phoneDigits;
    if (data.email.length > 200 || !EMAIL_RE.test(data.email)) {
      return NextResponse.json({ error: 'Please enter a valid email address.' }, { status: 400 });
    }
    if (!services.some((s) => s.title === data.service)) {
      return NextResponse.json({ error: 'Please choose a service from the list.' }, { status: 400 });
    }
    if (data.notes.length > 1000) {
      return NextResponse.json({ error: 'Notes are too long (max 1000 characters).' }, { status: 400 });
    }
    if (!isValidDateString(data.date)) {
      return NextResponse.json({ error: 'Please choose a valid date.' }, { status: 400 });
    }

    // Slot must exist for that day and not have started yet (clinic time)
    const slot = slotStatuses(data.date, new Set()).find((s) => s.time === data.timeSlot);
    if (!slot) {
      return NextResponse.json({ error: 'That time is not available on the selected day.' }, { status: 400 });
    }
    if (slot.status === 'past') {
      return NextResponse.json({ error: 'That time has already passed. Please choose a later slot.' }, { status: 400 });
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

    // Duplicate protection: one open request per patient per day. Catches
    // double-clicks and resubmissions that pick a different slot.
    const duplicate = await prisma.appointment.findFirst({
      where: {
        date: data.date,
        status: { not: 'Cancelled' },
        OR: [{ phone: data.phone }, { email: data.email }],
      },
      select: { bookingId: true },
    });
    if (duplicate) {
      return NextResponse.json(
        {
          error: `You already have an appointment request for this date (reference ${duplicate.bookingId}). Our team will contact you to confirm it. To change it, please call the clinic.`,
        },
        { status: 409 },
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
            name: data.name,
            phone: data.phone,
            email: data.email,
            service: data.service,
            date: data.date,
            time: data.timeSlot,
            preferredDoctor: doctor.name,
            notes: data.notes || null,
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

    // The appointment is saved. Email is best-effort: a failure is recorded on
    // the appointment (admin can retry) and never turns this into an error.
    const notification = appointment
      ? await sendAppointmentEmails(appointment.id).catch((err) => {
          console.error('[Fiji Dental API] Email step crashed for', bookingId, err);
          return { dentist: 'Failed' as const, patient: 'Skipped' as const };
        })
      : { dentist: 'Failed' as const, patient: 'Skipped' as const };

    const notified = notification.dentist === 'Sent';
    return NextResponse.json(
      {
        success: true,
        message: notified
          ? 'Appointment request received successfully'
          : 'Appointment request received, but the clinic could not be notified by email. Our team will still see your request.',
        appointmentId: bookingId,
        clinicNotified: notified,
        acknowledgementSent: notification.patient === 'Sent',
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
