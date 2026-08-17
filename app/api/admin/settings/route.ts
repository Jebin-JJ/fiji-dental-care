import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { prisma } from '@/lib/db';
import { verifySessionToken } from '@/lib/auth-server';
import { verifyPassword, hashPassword } from '@/lib/hash';

async function getAuthenticatedAdminEmail(): Promise<string | null> {
  const cookieStore = await cookies();
  const tokenCookie = cookieStore.get('admin_session');
  if (!tokenCookie || !tokenCookie.value) return null;
  const payload = verifySessionToken(tokenCookie.value);
  return payload ? payload.email : null;
}

// Update admin profile details (name, email)
export async function PATCH(request: Request) {
  try {
    const adminEmail = await getAuthenticatedAdminEmail();
    if (!adminEmail) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const data = await request.json();
    const { name, email } = data;

    if (!name || !email) {
      return NextResponse.json({ error: 'Name and email are required' }, { status: 400 });
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json({ error: 'Please enter a valid email address' }, { status: 400 });
    }

    // Check unique email clash if changed
    if (email.toLowerCase() !== adminEmail.toLowerCase()) {
      const clash = await prisma.adminUser.findUnique({
        where: { email: email.toLowerCase() },
      });
      if (clash) {
        return NextResponse.json({ error: 'Email address is already in use' }, { status: 400 });
      }
    }

    const updatedUser = await prisma.adminUser.update({
      where: { email: adminEmail },
      data: {
        name: name.trim(),
        email: email.trim().toLowerCase(),
      },
    });

    // Reset cookie session if email changed to match new email
    if (email.toLowerCase() !== adminEmail.toLowerCase()) {
      // Import cookie setting from auth-server is complex inside route directly
      // Let's return a flag indicating email was changed so client can handle redirection/re-auth if necessary, 
      // or we can generate a new token here.
      // Generating new session token is safer to prevent immediate logout!
      const crypto = await import('crypto');
      const secret = process.env.AUTH_SECRET || 'fijidentalcare-crm-cms-session-secret-token-key-32-chars-long';
      const expiresAt = Date.now() + 24 * 60 * 60 * 1000;
      const payload = JSON.stringify({ email: updatedUser.email, expires: expiresAt });
      const payloadBase64 = Buffer.from(payload).toString('base64');
      const signature = crypto.createHmac('sha256', secret).update(payloadBase64).digest('hex');
      const token = `${payloadBase64}.${signature}`;
      
      const cookieStore = await cookies();
      cookieStore.set('admin_session', token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        maxAge: 24 * 60 * 60,
        path: '/',
      });
    }

    return NextResponse.json({
      success: true,
      message: 'Profile updated successfully',
      user: { name: updatedUser.name, email: updatedUser.email },
    });
  } catch (error) {
    console.error('[Admin Settings API] PATCH error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

// Change admin password (requires old password check)
export async function PUT(request: Request) {
  try {
    const adminEmail = await getAuthenticatedAdminEmail();
    if (!adminEmail) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const data = await request.json();
    const { currentPassword, newPassword } = data;

    if (!currentPassword || !newPassword) {
      return NextResponse.json({ error: 'Current password and new password are required' }, { status: 400 });
    }

    // Fetch user from DB to verify old password
    const adminUser = await prisma.adminUser.findUnique({
      where: { email: adminEmail },
    });

    if (!adminUser) {
      return NextResponse.json({ error: 'Admin user not found' }, { status: 404 });
    }

    const isValidOld = verifyPassword(currentPassword, adminUser.passwordHash);
    if (!isValidOld) {
      return NextResponse.json({ error: 'Incorrect current password' }, { status: 400 });
    }

    // Password strength check (at least 6 chars)
    if (newPassword.length < 6) {
      return NextResponse.json({ error: 'New password must be at least 6 characters long' }, { status: 400 });
    }

    // Hash and update
    const newPasswordHash = hashPassword(newPassword);
    await prisma.adminUser.update({
      where: { email: adminEmail },
      data: {
        passwordHash: newPasswordHash,
      },
    });

    return NextResponse.json({ success: true, message: 'Password changed successfully' });
  } catch (error) {
    console.error('[Admin Settings API] PUT error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
