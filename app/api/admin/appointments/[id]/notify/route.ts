import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { isAuthenticated } from '@/lib/auth-server';
import { sendAppointmentEmails } from '@/lib/email/send';

interface RouteContext {
  params: Promise<{ id: string }>;
}

/**
 * Re-sends the dentist notification for an appointment (and the patient
 * acknowledgement too, if it has not been delivered yet).
 */
export async function POST(_request: Request, { params }: RouteContext) {
  if (!(await isAuthenticated())) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  try {
    const { id } = await params;
    const existing = await prisma.appointment.findUnique({ where: { id }, select: { id: true } });
    if (!existing) {
      return NextResponse.json({ error: 'Appointment not found' }, { status: 404 });
    }

    const result = await sendAppointmentEmails(id);
    const appointment = await prisma.appointment.findUnique({ where: { id } });

    if (result.dentist !== 'Sent') {
      return NextResponse.json(
        {
          success: false,
          error: appointment?.dentistEmailError || 'The notification email could not be sent.',
          appointment,
        },
        { status: 502 },
      );
    }
    return NextResponse.json({ success: true, result, appointment });
  } catch (error) {
    console.error('[Admin appointment notify API] error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
