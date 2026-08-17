import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';

export async function POST(request: Request) {
  try {
    const data = await request.json();

    // Server-side validation
    if (!data.name || !data.phone || !data.email || !data.subject || !data.message) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Phone format validation (simple 10-digit check)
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

    const currentYear = new Date().getFullYear();
    let enquiryId = '';
    let enquiry = null;
    let retries = 0;
    const maxRetries = 10;

    // Concurrency handling for sequential enquiry IDs
    while (retries < maxRetries) {
      try {
        const count = await prisma.enquiry.count({
          where: {
            enquiryId: {
              startsWith: `ENQ-${currentYear}-`,
            },
          },
        });
        
        enquiryId = `ENQ-${currentYear}-${String(count + 1 + retries).padStart(4, '0')}`;

        // Attempt to write to database
        enquiry = await prisma.enquiry.create({
          data: {
            enquiryId,
            name: data.name.trim(),
            phone: data.phone.trim(),
            email: data.email.trim().toLowerCase(),
            subject: data.subject.trim(),
            message: data.message.trim(),
            status: 'New',
          },
        });
        // Dispatch admin notification
        await prisma.notification.create({
          data: {
            type: 'ENQUIRY_NEW',
            description: `New contact enquiry received from ${enquiry.name}`,
            referenceId: enquiry.id,
            referenceType: 'ENQUIRY',
          },
        });
        break; // Success, exit retry loop
      } catch (err: any) {
        // P2002 is Prisma's unique constraint violation error code
        if (err.code === 'P2002' && retries < maxRetries - 1) {
          retries++;
          continue;
        }
        throw err; // Re-throw if other error or retries exhausted
      }
    }

    console.log('[Fiji Dental API] Contact enquiry successfully persisted:', enquiryId);

    return NextResponse.json(
      { 
        success: true, 
        message: 'Enquiry submitted successfully', 
        enquiryId,
        enquiry
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('[Fiji Dental API] Error processing contact enquiry:', error);
    return NextResponse.json(
      { error: 'Internal Server Error' },
      { status: 500 }
    );
  }
}
