import { NextResponse } from 'next/server';
import { isAuthenticated } from '@/lib/auth-server';
import { writeFile, mkdir } from 'fs/promises';
import crypto from 'crypto';
import path from 'path';

const MAX_BYTES = 5 * 1024 * 1024; // 5 MB

// Only raster images. SVG and HTML are refused: served from /uploads they
// could run scripts on the clinic's domain.
const ALLOWED: Record<string, string> = {
  'image/jpeg': 'jpg',
  'image/png': 'png',
  'image/webp': 'webp',
  'image/gif': 'gif',
  'image/avif': 'avif',
};

/** Checks the file's first bytes so a renamed file can't pass as an image. */
function sniffImage(buf: Buffer): string | null {
  if (buf.length < 12) return null;
  if (buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) return 'image/jpeg';
  if (buf.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))) return 'image/png';
  if (buf.subarray(0, 4).toString('ascii') === 'RIFF' && buf.subarray(8, 12).toString('ascii') === 'WEBP') return 'image/webp';
  if (buf.subarray(0, 4).toString('ascii') === 'GIF8') return 'image/gif';
  if (buf.subarray(4, 12).toString('ascii').startsWith('ftypavi')) return 'image/avif';
  return null;
}

export async function POST(request: Request) {
  try {
    if (!(await isAuthenticated())) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const formData = await request.formData().catch(() => null);
    const file = formData?.get('file');
    if (!file || typeof file === 'string') {
      return NextResponse.json({ error: 'No file provided' }, { status: 400 });
    }
    if (file.size > MAX_BYTES) {
      return NextResponse.json({ error: 'Image is too large. Maximum size is 5 MB.' }, { status: 413 });
    }

    const buffer = Buffer.from(await file.arrayBuffer());
    const detected = sniffImage(buffer);
    if (!detected || !ALLOWED[detected]) {
      return NextResponse.json({ error: 'Please upload a JPG, PNG, WebP, GIF or AVIF image.' }, { status: 415 });
    }

    const uploadDir = path.join(process.cwd(), 'public', 'uploads');
    await mkdir(uploadDir, { recursive: true });

    // Keep a readable base name, but take the extension from the real content.
    const base = path
      .parse(file.name)
      .name.replace(/[^a-zA-Z0-9\-_]/g, '_')
      .slice(0, 60) || 'image';
    const filename = `${Date.now()}_${crypto.randomBytes(3).toString('hex')}_${base}.${ALLOWED[detected]}`;
    await writeFile(path.join(uploadDir, filename), buffer);

    return NextResponse.json({ success: true, url: `/uploads/${filename}` });
  } catch (error) {
    console.error('[Admin Upload API] POST error:', error);
    return NextResponse.json(
      { error: 'The image could not be saved on the server.' },
      { status: 500 },
    );
  }
}
