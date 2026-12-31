import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { SESSION_COOKIE, verifySessionToken } from '@/lib/session-token';

// Next 16 "proxy" (formerly middleware), Node runtime. Redirects signed-out
// visitors away from admin screens. The signature is verified here, not just
// decoded, so a hand-made cookie can't open the admin shell. Every admin API
// route still checks the session itself.
// Admin screens must never be indexed, whatever robots.txt says.
const NOINDEX = 'noindex, nofollow, noarchive';
const withNoindex = (res: NextResponse) => {
  res.headers.set('X-Robots-Tag', NOINDEX);
  return res;
};

export function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  const session = verifySessionToken(request.cookies.get(SESSION_COOKIE)?.value);

  if (pathname === '/admin/login') {
    // Already signed in: skip the login form.
    if (session) return withNoindex(NextResponse.redirect(new URL('/admin', request.url)));
    return withNoindex(NextResponse.next());
  }

  if (!session) {
    const loginUrl = new URL('/admin/login', request.url);
    loginUrl.searchParams.set('next', pathname + search);
    const res = NextResponse.redirect(loginUrl);
    // Clear an expired or tampered cookie
    if (request.cookies.get(SESSION_COOKIE)) res.cookies.delete(SESSION_COOKIE);
    return withNoindex(res);
  }

  return withNoindex(NextResponse.next());
}

export const config = {
  matcher: ['/admin/:path*'],
};
