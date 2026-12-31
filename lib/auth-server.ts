import { cookies } from 'next/headers';
import { prisma } from '@/lib/db';
import { verifyPassword } from './hash';
import {
  SESSION_COOKIE,
  createSessionToken,
  verifySessionToken,
  sessionCookieOptions,
} from './session-token';

export { createSessionToken, verifySessionToken };

/** Sets the signed session cookie for an admin email. */
export async function setSessionCookie(email: string) {
  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE, createSessionToken(email), sessionCookieOptions);
}

/**
 * Authenticates an admin, creates a session, and sets the HTTP-only cookie.
 */
export async function authenticateAdmin(email: string, password: string): Promise<boolean> {
  try {
    const adminUser = await prisma.adminUser.findUnique({
      where: { email: email.trim().toLowerCase() },
    });
    if (!adminUser) return false;
    if (!verifyPassword(password, adminUser.passwordHash)) return false;
    await setSessionCookie(adminUser.email);
    return true;
  } catch (error) {
    console.error('Authentication error:', error);
    return false;
  }
}

/** The signed-in admin's email, or null. */
export async function getSessionEmail(): Promise<string | null> {
  try {
    const cookieStore = await cookies();
    const payload = verifySessionToken(cookieStore.get(SESSION_COOKIE)?.value);
    return payload ? payload.email : null;
  } catch (error) {
    console.error('Check authentication error:', error);
    return null;
  }
}

/** Checks if the current request is authenticated. */
export async function isAuthenticated(): Promise<boolean> {
  return (await getSessionEmail()) !== null;
}

/** Log out the admin by deleting the session cookie. */
export async function logoutAdmin() {
  try {
    const cookieStore = await cookies();
    cookieStore.delete(SESSION_COOKIE);
  } catch (error) {
    console.error('Logout error:', error);
  }
}
