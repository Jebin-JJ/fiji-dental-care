// Signed admin session tokens. Pure Node crypto, so both the route handlers
// and proxy.ts (Node runtime in Next 16) can verify a session the same way.

import crypto from 'crypto';

export const SESSION_COOKIE = 'admin_session';
export const SESSION_DURATION_MS = 24 * 60 * 60 * 1000; // 24 hours

const DEV_FALLBACK_SECRET = 'fijidentalcare-dev-only-session-secret-change-me';

function getSecretKey(): string {
  const secret = process.env.AUTH_SECRET;
  if (secret && secret.length >= 16) return secret;
  if (process.env.NODE_ENV === 'production') {
    // A known fallback secret would let anyone forge an admin session.
    throw new Error('AUTH_SECRET must be set (at least 16 characters) in production.');
  }
  return DEV_FALLBACK_SECRET;
}

function sign(payloadBase64: string): string {
  return crypto.createHmac('sha256', getSecretKey()).update(payloadBase64).digest('hex');
}

export function createSessionToken(email: string): string {
  const payload = JSON.stringify({ email, expires: Date.now() + SESSION_DURATION_MS });
  const payloadBase64 = Buffer.from(payload).toString('base64');
  return `${payloadBase64}.${sign(payloadBase64)}`;
}

/** Returns the payload of a valid, unexpired token, otherwise null. */
export function verifySessionToken(token: string | undefined | null): { email: string; expires: number } | null {
  try {
    if (!token) return null;
    const parts = token.split('.');
    if (parts.length !== 2) return null;
    const [payloadBase64, signature] = parts;

    const expected = Buffer.from(sign(payloadBase64), 'hex');
    const given = Buffer.from(signature, 'hex');
    if (expected.length !== given.length || !crypto.timingSafeEqual(expected, given)) return null;

    const payload = JSON.parse(Buffer.from(payloadBase64, 'base64').toString('utf-8'));
    if (typeof payload?.email !== 'string' || typeof payload?.expires !== 'number') return null;
    if (payload.expires < Date.now()) return null;
    return payload;
  } catch {
    return null;
  }
}

export const sessionCookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === 'production',
  sameSite: 'lax' as const,
  maxAge: SESSION_DURATION_MS / 1000,
  path: '/',
};
