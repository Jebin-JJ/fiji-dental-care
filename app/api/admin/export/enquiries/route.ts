import { prisma } from '@/lib/db';
import { isAuthenticated } from '@/lib/auth-server';

export async function GET() {
  try {
    const auth = await isAuthenticated();
    if (!auth) {
      return new Response('Unauthorized', { status: 401 });
    }

    const enquiries = await prisma.enquiry.findMany({
      orderBy: { createdAt: 'desc' },
    });

    const headers = [
      'Enquiry ID',
      'Name',
      'Phone',
      'Email',
      'Subject',
      'Message',
      'Status',
      'Created At',
    ];

    const keys = [
      'enquiryId',
      'name',
      'phone',
      'email',
      'subject',
      'message',
      'status',
      'createdAt',
    ];

    const csvContent = [
      headers.join(','),
      ...enquiries.map(row => 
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
        'Content-Disposition': 'attachment; filename="enquiries_export.csv"',
      },
    });
  } catch (error) {
    console.error('[Export Enquiries API] Error:', error);
    return new Response('Internal Server Error', { status: 500 });
  }
}
