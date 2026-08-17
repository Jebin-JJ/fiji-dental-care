import { prisma } from '@/lib/db';
import { isAuthenticated } from '@/lib/auth-server';

export async function GET() {
  try {
    const auth = await isAuthenticated();
    if (!auth) {
      return new Response('Unauthorized', { status: 401 });
    }

    const appointments = await prisma.appointment.findMany({
      orderBy: { createdAt: 'desc' },
    });

    const headers = [
      'Booking ID',
      'Patient Name',
      'Phone',
      'Email',
      'Service',
      'Date',
      'Time',
      'Preferred Doctor',
      'Status',
      'Notes',
      'Created At',
    ];

    const keys = [
      'bookingId',
      'name',
      'phone',
      'email',
      'service',
      'date',
      'time',
      'preferredDoctor',
      'status',
      'notes',
      'createdAt',
    ];

    const csvContent = [
      headers.join(','),
      ...appointments.map(row => 
        keys.map(key => {
          const val = row[key as keyof typeof row];
          const cell = val === null || val === undefined ? '' : String(val);
          const escaped = cell.replace(/"/g, '""');
          return `"${escaped}"`;
        }).join(',')
      )
    ].join('\n');

    return new Response(csvContent, {
      headers: {
        'Content-Type': 'text/csv; charset=utf-8',
        'Content-Disposition': 'attachment; filename="appointments_export.csv"',
      },
    });
  } catch (error) {
    console.error('[Export Appointments API] Error:', error);
    return new Response('Internal Server Error', { status: 500 });
  }
}
