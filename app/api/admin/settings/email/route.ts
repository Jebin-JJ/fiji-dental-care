import { NextResponse } from 'next/server';
import { isAuthenticated } from '@/lib/auth-server';
import { getPublicEmailSettings, parseEmailSettingsInput, saveEmailSettings } from '@/lib/email/settings';

// SMTP settings for appointment emails. Admin only. The password is write-only:
// it is never included in any response.

export async function GET() {
  if (!(await isAuthenticated())) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  try {
    return NextResponse.json({ success: true, settings: await getPublicEmailSettings() });
  } catch (error) {
    console.error('[Admin Email Settings API] GET error:', error);
    return NextResponse.json({ error: 'Could not load email settings.' }, { status: 500 });
  }
}

export async function PUT(request: Request) {
  if (!(await isAuthenticated())) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  try {
    const body = await request.json().catch(() => null);
    const parsed = parseEmailSettingsInput(body);
    if ('error' in parsed) {
      return NextResponse.json({ error: parsed.error }, { status: 400 });
    }
    await saveEmailSettings(parsed.data);
    return NextResponse.json({ success: true, settings: await getPublicEmailSettings() });
  } catch (error) {
    console.error('[Admin Email Settings API] PUT error:', error);
    return NextResponse.json({ error: 'Could not save email settings.' }, { status: 500 });
  }
}
