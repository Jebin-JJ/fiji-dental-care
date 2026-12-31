import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { getSessionEmail, setSessionCookie } from '@/lib/auth-server';
import { verifyPassword, hashPassword } from '@/lib/hash';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// The signed-in admin's profile (never includes the password hash)
export async function GET() {
  const adminEmail = await getSessionEmail();
  if (!adminEmail) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  try {
    const user = await prisma.adminUser.findUnique({
      where: { email: adminEmail },
      select: { name: true, email: true, updatedAt: true },
    });
    if (!user) return NextResponse.json({ error: 'Admin user not found' }, { status: 404 });
    return NextResponse.json({ success: true, user });
  } catch (error) {
    console.error('[Admin Settings API] GET error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

// Update admin profile details (name, email)
export async function PATCH(request: Request) {
  try {
    const adminEmail = await getSessionEmail();
    if (!adminEmail) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const data = await request.json().catch(() => null);
    const name = typeof data?.name === 'string' ? data.name.trim() : '';
    const email = typeof data?.email === 'string' ? data.email.trim().toLowerCase() : '';

    if (!name || !email) {
      return NextResponse.json({ error: 'Name and email are required' }, { status: 400 });
    }
    if (name.length > 80) {
      return NextResponse.json({ error: 'Name must be 80 characters or fewer' }, { status: 400 });
    }
    if (!EMAIL_RE.test(email)) {
      return NextResponse.json({ error: 'Please enter a valid email address' }, { status: 400 });
    }

    const emailChanged = email !== adminEmail.toLowerCase();
    if (emailChanged) {
      const clash = await prisma.adminUser.findUnique({ where: { email } });
      if (clash) {
        return NextResponse.json({ error: 'Email address is already in use' }, { status: 400 });
      }
    }

    const updatedUser = await prisma.adminUser.update({
      where: { email: adminEmail },
      data: { name, email },
    });

    // Re-issue the session for the new email so the admin stays signed in.
    if (emailChanged) await setSessionCookie(updatedUser.email);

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
    const adminEmail = await getSessionEmail();
    if (!adminEmail) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const data = await request.json().catch(() => null);
    const currentPassword = typeof data?.currentPassword === 'string' ? data.currentPassword : '';
    const newPassword = typeof data?.newPassword === 'string' ? data.newPassword : '';

    if (!currentPassword || !newPassword) {
      return NextResponse.json({ error: 'Current password and new password are required' }, { status: 400 });
    }

    const adminUser = await prisma.adminUser.findUnique({ where: { email: adminEmail } });
    if (!adminUser) {
      return NextResponse.json({ error: 'Admin user not found' }, { status: 404 });
    }

    if (!verifyPassword(currentPassword, adminUser.passwordHash)) {
      return NextResponse.json({ error: 'Your current password is incorrect' }, { status: 400 });
    }

    if (newPassword.length < 8) {
      return NextResponse.json({ error: 'New password must be at least 8 characters long' }, { status: 400 });
    }
    if (newPassword === currentPassword) {
      return NextResponse.json({ error: 'Choose a password different from your current one' }, { status: 400 });
    }

    await prisma.adminUser.update({
      where: { email: adminEmail },
      data: { passwordHash: hashPassword(newPassword) },
    });

    return NextResponse.json({ success: true, message: 'Password changed successfully' });
  } catch (error) {
    console.error('[Admin Settings API] PUT error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
