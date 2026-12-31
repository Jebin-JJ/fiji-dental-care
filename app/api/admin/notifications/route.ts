import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { isAuthenticated } from '@/lib/auth-server';

// Latest 50 notifications plus the true unread total (the bell polls this).
export async function GET() {
  try {
    if (!(await isAuthenticated())) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    const [notifications, unreadCount] = await Promise.all([
      prisma.notification.findMany({ orderBy: { createdAt: 'desc' }, take: 50 }),
      prisma.notification.count({ where: { isRead: false } }),
    ]);
    return NextResponse.json({ success: true, notifications, unreadCount });
  } catch (error) {
    console.error('[Admin Notifications API] GET error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

// Mark a single notification as read
export async function PATCH(request: Request) {
  try {
    if (!(await isAuthenticated())) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    const data = await request.json().catch(() => null);
    const id = typeof data?.id === 'string' ? data.id : '';
    if (!id) {
      return NextResponse.json({ error: 'Notification ID is required' }, { status: 400 });
    }
    const result = await prisma.notification.updateMany({ where: { id }, data: { isRead: true } });
    if (result.count === 0) {
      return NextResponse.json({ error: 'Notification not found' }, { status: 404 });
    }
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('[Admin Notifications API] PATCH error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

// Mark all notifications as read
export async function PUT() {
  try {
    if (!(await isAuthenticated())) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    await prisma.notification.updateMany({ where: { isRead: false }, data: { isRead: true } });
    return NextResponse.json({ success: true, message: 'All notifications marked as read' });
  } catch (error) {
    console.error('[Admin Notifications API] PUT error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
