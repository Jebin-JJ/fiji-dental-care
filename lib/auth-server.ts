import crypto from 'crypto';
import { cookies } from 'next/headers';
import { prisma } from '@/lib/db';
import { verifyPassword } from './hash';

const COOKIE_NAME = 'admin_session';
const SESSION_DURATION = 24 * 60 * 60 * 1000; // 24 hours

// Retrieve secret key from environment
function getSecretKey(): string {
  return process.env.AUTH_SECRET || 'fijidentalcare-crm-cms-session-secret-token-key-32-chars-long';
}

/**
 * Creates a secure signed session token for an administrator email
 */
export function createSessionToken(email: string): string {
  const secret = getSecretKey();
  const expiresAt = Date.now() + SESSION_DURATION;
  const payload = JSON.stringify({ email, expires: expiresAt });
  const payloadBase64 = Buffer.from(payload).toString('base64');
  const signature = crypto.createHmac('sha256', secret).update(payloadBase64).digest('hex');
  return `${payloadBase64}.${signature}`;
}

/**
 * Verifies a signed session token. Returns the payload or null if invalid/expired.
 */
export function verifySessionToken(token: string): { email: string; expires: number } | null {
  try {
    const parts = token.split('.');
    if (parts.length !== 2) return null;
    const [payloadBase64, signature] = parts;
    const secret = getSecretKey();
    
    // Verify HMAC signature
    const expectedSignature = crypto.createHmac('sha256', secret).update(payloadBase64).digest('hex');
    if (signature !== expectedSignature) return null;
    
    // Decode and parse payload
    const payloadJson = Buffer.from(payloadBase64, 'base64').toString('utf-8');
    const payload = JSON.parse(payloadJson);
    
    // Check expiration
    if (payload.expires < Date.now()) return null;
    
    return payload;
  } catch (error) {
    console.error('Session token verification error:', error);
    return null;
  }
}

/**
 * Authenticates an admin, creates a session, and sets the HTTP-Only cookie.
 */
export async function authenticateAdmin(email: string, password: string): Promise<boolean> {
  try {
    // 1. Fetch user from DB
    const adminUser = await prisma.adminUser.findUnique({
      where: { email: email.toLowerCase() },
    });

    if (!adminUser) return false;

    // 2. Verify hashed password
    const isValid = verifyPassword(password, adminUser.passwordHash);
    if (!isValid) return false;

    // 3. Generate token
    const token = createSessionToken(adminUser.email);

    // 4. Save to HTTP-only cookie
    const cookieStore = await cookies();
    cookieStore.set(COOKIE_NAME, token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 24 * 60 * 60, // 24 hours in seconds
      path: '/',
    });

    return true;
  } catch (error) {
    console.error('Authentication error:', error);
    return false;
  }
}

/**
 * Checks if the current request is authenticated.
 */
export async function isAuthenticated(): Promise<boolean> {
  try {
    const cookieStore = await cookies();
    const tokenCookie = cookieStore.get(COOKIE_NAME);
    if (!tokenCookie || !tokenCookie.value) return false;
    
    const payload = verifySessionToken(tokenCookie.value);
    if (!payload) return false;
    
    return true;
  } catch (error) {
    console.error('Check authentication error:', error);
    return false;
  }
}

/**
 * Log out the admin by deleting the session cookie.
 */
export async function logoutAdmin() {
  try {
    const cookieStore = await cookies();
    cookieStore.delete(COOKIE_NAME);
  } catch (error) {
    console.error('Logout error:', error);
  }
}
