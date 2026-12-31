import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { isAuthenticated } from '@/lib/auth-server';
import { getCmsPage, cmsFieldKeys, mergeCmsContent } from '@/lib/cms-schema';

interface RouteContext {
  params: Promise<{ slug: string }>;
}

const MAX_FIELD_LENGTH = 5000;

async function readStored(slug: string): Promise<Record<string, unknown>> {
  const record = await prisma.pageContent.findUnique({ where: { pageSlug: slug } });
  if (!record) return {};
  try {
    const parsed = JSON.parse(record.content);
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

// Public: page copy is shown on the public site. Returns saved values merged
// over the defaults, so the editor and the site always show the same text.
export async function GET(_request: Request, context: RouteContext) {
  const { slug } = await context.params;
  const page = getCmsPage(slug);
  if (!page) {
    return NextResponse.json({ success: false, error: 'Unknown page' }, { status: 404 });
  }
  try {
    const stored = await readStored(slug);
    return NextResponse.json({ success: true, content: mergeCmsContent(stored, page.defaults) });
  } catch (err) {
    console.error(`[Content API] GET ${slug} error:`, err);
    return NextResponse.json({ success: false, error: 'Failed to load content' }, { status: 500 });
  }
}

export async function PUT(request: Request, context: RouteContext) {
  if (!(await isAuthenticated())) {
    return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
  }
  const { slug } = await context.params;
  const page = getCmsPage(slug);
  if (!page) {
    return NextResponse.json({ success: false, error: 'Unknown page' }, { status: 404 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ success: false, error: 'Invalid JSON' }, { status: 400 });
  }
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return NextResponse.json({ success: false, error: 'Invalid content' }, { status: 400 });
  }

  // Only accept fields this page defines, as trimmed strings.
  const incoming = body as Record<string, unknown>;
  const updates: Record<string, string> = {};
  for (const key of cmsFieldKeys(page)) {
    const value = incoming[key];
    if (value === undefined) continue;
    if (typeof value !== 'string') {
      return NextResponse.json({ success: false, error: `"${key}" must be text` }, { status: 400 });
    }
    if (value.length > MAX_FIELD_LENGTH) {
      return NextResponse.json({ success: false, error: `"${key}" is too long` }, { status: 400 });
    }
    updates[key] = value.trim();
  }

  try {
    // Merge into what's stored so data the editor doesn't show (e.g. legacy
    // `items` lists) is never wiped by a save.
    const stored = await readStored(slug);
    const contentString = JSON.stringify({ ...stored, ...updates });

    await prisma.pageContent.upsert({
      where: { pageSlug: slug },
      update: { content: contentString },
      create: { pageSlug: slug, content: contentString },
    });

    const saved = await readStored(slug);
    return NextResponse.json({ success: true, content: mergeCmsContent(saved, page.defaults) });
  } catch (err) {
    console.error(`[Content API] PUT ${slug} error:`, err);
    return NextResponse.json({ success: false, error: 'Failed to save content' }, { status: 500 });
  }
}
