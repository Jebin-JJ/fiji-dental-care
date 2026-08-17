import { prisma } from '@/lib/db';
import { isAuthenticated } from '@/lib/auth-server';

export async function GET() {
  try {
    const auth = await isAuthenticated();
    if (!auth) {
      return new Response('Unauthorized', { status: 401 });
    }

    const posts = await prisma.blogPost.findMany({
      orderBy: { createdAt: 'desc' },
    });

    const headers = [
      'ID',
      'Title',
      'Slug',
      'Category',
      'Author',
      'Status',
      'Published Date',
      'Created Date',
      'Featured',
      'Image URL',
      'Image Alt Text',
      'SEO Title',
      'SEO Description',
    ];

    const keys = [
      'id',
      'title',
      'slug',
      'category',
      'author',
      'status',
      'publishedAt',
      'createdAt',
      'featured',
      'featuredImage',
      'imageAltText',
      'seoTitle',
      'seoDescription',
    ];

    const csvContent = [
      headers.join(','),
      ...posts.map(row => 
        keys.map(key => {
          const val = row[key as keyof typeof row];
          const cell = val === null || val === undefined ? '' : String(val);
          const escaped = cell.replace(/"/g, '""');
          return `"${escaped}"`;
        }).join(',')
      )
    ].join('\n');

    return new Response(csvContent, {
      headers: {
        'Content-Type': 'text/csv; charset=utf-8',
        'Content-Disposition': 'attachment; filename="blog_export.csv"',
      },
    });
  } catch (error) {
    console.error('[Export Blog API] Error:', error);
    return new Response('Internal Server Error', { status: 500 });
  }
}
