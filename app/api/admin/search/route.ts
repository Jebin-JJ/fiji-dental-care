import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { isAuthenticated } from '@/lib/auth-server';

export async function GET(request: Request) {
  try {
    const auth = await isAuthenticated();
    if (!auth) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const query = searchParams.get('q')?.trim() || '';

    if (!query) {
      return NextResponse.json({ 
        success: true, 
        appointments: [], 
        enquiries: [], 
        blogPosts: [] 
      });
    }

    // 1. Search Appointments
    const appointments = await prisma.appointment.findMany({
      where: {
        OR: [
          { name: { contains: query } },
          { phone: { contains: query } },
          { email: { contains: query } },
          { bookingId: { contains: query } },
          { service: { contains: query } },
        ],
      },
      take: 5,
      orderBy: { createdAt: 'desc' },
    });

    // 2. Search Enquiries
    const enquiries = await prisma.enquiry.findMany({
      where: {
        OR: [
          { name: { contains: query } },
          { phone: { contains: query } },
          { email: { contains: query } },
          { enquiryId: { contains: query } },
          { subject: { contains: query } },
        ],
      },
      take: 5,
      orderBy: { createdAt: 'desc' },
    });

    // 3. Search BlogPosts
    const blogPosts = await prisma.blogPost.findMany({
      where: {
        OR: [
          { title: { contains: query } },
          { category: { name: { contains: query } } },
          { author: { contains: query } },
          { status: { contains: query } },
        ],
      },
      take: 5,
      orderBy: { createdAt: 'desc' },
    });

    return NextResponse.json({
      success: true,
      appointments,
      enquiries,
      blogPosts,
    });
  } catch (error) {
    console.error('[Admin Search API] GET error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
