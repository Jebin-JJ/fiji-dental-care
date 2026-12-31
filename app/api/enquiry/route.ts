import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { rateLimit, clientIp } from '@/lib/rate-limit';

// Remove control characters (keeps newlines in the message) and trim.
const clean = (v: unknown, keepNewlines = false) => {
  if (typeof v !== 'string') return '';
  const pattern = keepNewlines ? /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g : /[\u0000-\u001F\u007F]/g;
  return v.replace(pattern, keepNewlines ? '' : ' ').trim();
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  try {
    // Abuse protection: at most 5 enquiries per IP every 10 minutes.
    const limit = rateLimit(`enquiry:${clientIp(request)}`, 5, 10 * 60 * 1000);
    if (!limit.ok) {
      return NextResponse.json(
        { error: 'Too many messages sent. Please wait a few minutes, or call the clinic.' },
        { status: 429, headers: { 'Retry-After': String(limit.retryAfterSec) } },
      );
    }

    const raw = (await request.json().catch(() => null)) as Record<string, unknown> | null;
    if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
      return NextResponse.json({ error: 'Invalid request.' }, { status: 400 });
    }

    // Honeypot: bots that fill the hidden field get a normal-looking reply, nothing is saved.
    if (clean(raw.website)) {
      return NextResponse.json({ success: true, message: 'Enquiry submitted successfully', enquiryId: '' }, { status: 201 });
    }

    const data = {
      name: clean(raw.name).replace(/\s+/g, ' '),
      phone: clean(raw.phone),
      email: clean(raw.email).toLowerCase(),
      subject: clean(raw.subject).replace(/\s+/g, ' '),
      message: clean(raw.message, true),
    };

    if (!data.name || !data.phone || !data.email || !data.subject || !data.message) {
      return NextResponse.json({ error: 'Please fill in all required fields.' }, { status: 400 });
    }
    if (data.name.length > 100 || data.name.length < 2 || !/\p{L}/u.test(data.name) || /[<>{}]/.test(data.name)) {
      return NextResponse.json({ error: 'Please enter your full name.' }, { status: 400 });
    }
    const phoneDigits = data.phone.replace(/\D/g, '');
    if (phoneDigits.length < 10 || phoneDigits.length > 13) {
      return NextResponse.json({ error: 'Please enter a valid 10-digit mobile number.' }, { status: 400 });
    }
    if (data.email.length > 200 || !EMAIL_RE.test(data.email)) {
      return NextResponse.json({ error: 'Please enter a valid email address.' }, { status: 400 });
    }
    if (data.subject.length > 150) {
      return NextResponse.json({ error: 'Subject is too long (max 150 characters).' }, { status: 400 });
    }
    if (data.message.length > 3000) {
      return NextResponse.json({ error: 'Message is too long (max 3000 characters).' }, { status: 400 });
    }

    const currentYear = new Date().getFullYear();
    const prefix = `ENQ-${currentYear}-`;
    let enquiryId = '';
    let enquiry = null;

    // Sequential IDs from the highest existing number (not the row count, which
    // drops after deletions and would collide). Retries cover concurrent submits.
    for (let attempt = 0; attempt < 10; attempt++) {
      const last = await prisma.enquiry.findFirst({
        where: { enquiryId: { startsWith: prefix } },
        orderBy: { enquiryId: 'desc' },
        select: { enquiryId: true },
      });
      const lastNum = last ? Number(last.enquiryId.slice(prefix.length)) || 0 : 0;
      enquiryId = `${prefix}${String(lastNum + 1 + attempt).padStart(4, '0')}`;
      try {
        enquiry = await prisma.enquiry.create({
          data: { enquiryId, ...data, status: 'New' },
        });
        break;
      } catch (err: unknown) {
        if ((err as { code?: string }).code === 'P2002' && attempt < 9) continue;
        throw err;
      }
    }
    if (!enquiry) throw new Error('Could not allocate an enquiry ID');

    // Admin bell notification. A failure here must not tell the visitor their
    // message was lost: it is already saved.
    try {
      await prisma.notification.create({
        data: {
          type: 'ENQUIRY_NEW',
          description: `New contact enquiry received from ${enquiry.name}`,
          referenceId: enquiry.id,
          referenceType: 'ENQUIRY',
        },
      });
    } catch (err) {
      console.error('[Enquiry API] Notification create failed:', err);
    }

    return NextResponse.json({ success: true, message: 'Enquiry submitted successfully', enquiryId }, { status: 201 });
  } catch (error) {
    console.error('[Enquiry API] Error processing contact enquiry:', error);
    return NextResponse.json({ error: 'Something went wrong. Please try again or call the clinic.' }, { status: 500 });
  }
}
