import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { isAuthenticated } from '@/lib/auth-server';
import { globalSettingsDefaults } from '@/lib/cms-defaults';

// Public: the clinic's contact details are shown in the site header and footer.
export async function GET() {
  try {
    const settings = await prisma.globalSettings.findFirst();
    return NextResponse.json({ success: true, settings: settings || globalSettingsDefaults });
  } catch (err) {
    console.error('[Site Settings API] GET error:', err);
    return NextResponse.json({ success: false, error: 'Failed to load settings' }, { status: 500 });
  }
}

const FIELDS = {
  clinicName: { label: 'Clinic name', max: 80, required: true },
  phone: { label: 'Phone number', max: 30, required: true },
  whatsapp: { label: 'WhatsApp number', max: 20, required: true },
  email: { label: 'Email address', max: 120, required: true },
  address: { label: 'Address', max: 300, required: true },
  appointmentBtnText: { label: 'Booking button text', max: 40, required: true },
} as const;

export async function PUT(request: Request) {
  if (!(await isAuthenticated())) {
    return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
  }
  try {
    const body = await request.json().catch(() => null);
    if (!body || typeof body !== 'object') {
      return NextResponse.json({ success: false, error: 'Invalid request body' }, { status: 400 });
    }

    const data: Record<string, string> = {};
    for (const [key, rule] of Object.entries(FIELDS)) {
      const raw = (body as Record<string, unknown>)[key];
      const value = typeof raw === 'string' ? raw.trim() : '';
      if (rule.required && !value) {
        return NextResponse.json({ success: false, error: `${rule.label} can’t be empty.` }, { status: 400 });
      }
      if (value.length > rule.max) {
        return NextResponse.json({ success: false, error: `${rule.label} must be ${rule.max} characters or fewer.` }, { status: 400 });
      }
      data[key] = value;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
      return NextResponse.json({ success: false, error: 'Enter a valid email address.' }, { status: 400 });
    }
    if (!/^\d{10,15}$/.test(data.whatsapp.replace(/[\s+()-]/g, ''))) {
      return NextResponse.json({ success: false, error: 'WhatsApp number should be 10–15 digits.' }, { status: 400 });
    }
    data.whatsapp = data.whatsapp.replace(/[\s+()-]/g, '');

    const existing = await prisma.globalSettings.findFirst();
    const settings = existing
      ? await prisma.globalSettings.update({ where: { id: existing.id }, data })
      : await prisma.globalSettings.create({ data });

    return NextResponse.json({ success: true, settings });
  } catch (err) {
    console.error('[Site Settings API] PUT error:', err);
    return NextResponse.json({ success: false, error: 'Failed to save settings' }, { status: 500 });
  }
}
