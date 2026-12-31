import { NextResponse } from 'next/server';
import { isAuthenticated } from '@/lib/auth-server';
import { sendTestEmail } from '@/lib/email/send';
import { rateLimit, clientIp } from '@/lib/rate-limit';

// Sends a test email to the saved notification recipient using the saved SMTP settings.
export async function POST(request: Request) {
  if (!(await isAuthenticated())) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  const limit = rateLimit(`email-test:${clientIp(request)}`, 10, 10 * 60 * 1000);
  if (!limit.ok) {
    return NextResponse.json({ error: 'Too many test emails. Please wait a few minutes.' }, { status: 429 });
  }
  try {
    const error = await sendTestEmail();
    if (error) return NextResponse.json({ success: false, error }, { status: 502 });
    return NextResponse.json({ success: true, message: 'Test email sent. Check the recipient inbox (and spam folder).' });
  } catch (error) {
    console.error('[Admin Email Test API] error:', error);
    return NextResponse.json({ success: false, error: 'Could not send the test email.' }, { status: 500 });
  }
}
