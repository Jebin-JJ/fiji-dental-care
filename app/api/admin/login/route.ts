import { NextResponse } from 'next/server';
import { authenticateAdmin } from '@/lib/auth-server';
import { rateLimit, clientIp } from '@/lib/rate-limit';

export async function POST(request: Request) {
  // Slow down password guessing: 10 attempts per 15 minutes per IP.
  const limit = rateLimit(`admin-login:${clientIp(request)}`, 10, 15 * 60 * 1000);
  if (!limit.ok) {
    return NextResponse.json(
      { error: `Too many sign-in attempts. Try again in ${Math.ceil(limit.retryAfterSec / 60)} minutes.` },
      { status: 429, headers: { 'Retry-After': String(limit.retryAfterSec) } },
    );
  }

  try {
    const data = await request.json().catch(() => null);
    const email = typeof data?.email === 'string' ? data.email : '';
    const password = typeof data?.password === 'string' ? data.password : '';

    if (!email || !password) {
      return NextResponse.json({ error: 'Enter your email and password.' }, { status: 400 });
    }

    if (await authenticateAdmin(email, password)) {
      return NextResponse.json({ success: true, message: 'Authenticated successfully' });
    }
    return NextResponse.json({ error: 'That email and password don’t match an admin account.' }, { status: 401 });
  } catch (error) {
    console.error('[Admin Login API] Login error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
