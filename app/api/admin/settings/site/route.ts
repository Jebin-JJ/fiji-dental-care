import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { isAuthenticated } from '@/lib/auth-server';

import { cmsDefaults } from '@/lib/cms-defaults';

export async function GET(request: Request) {
  try {
    const settings = await prisma.globalSettings.findFirst();
    return NextResponse.json({ success: true, settings: settings || cmsDefaults.global });
  } catch (err) {
    return NextResponse.json({ success: false, error: 'Failed' }, { status: 500 });
  }
}

export async function PUT(request: Request) {
  const isAuth = await isAuthenticated();
  if (!isAuth) {
    return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
  }
  try {
    const data = await request.json();
    let settings = await prisma.globalSettings.findFirst();

    if (settings) {
      settings = await prisma.globalSettings.update({
        where: { id: settings.id },
        data: {
          clinicName: data.clinicName,
          phone: data.phone,
          whatsapp: data.whatsapp,
          email: data.email,
          address: data.address,
          appointmentBtnText: data.appointmentBtnText,
        }
      });
    } else {
      settings = await prisma.globalSettings.create({
        data: {
          clinicName: data.clinicName,
          phone: data.phone,
          whatsapp: data.whatsapp,
          email: data.email,
          address: data.address,
          appointmentBtnText: data.appointmentBtnText,
        }
      });
    }

    return NextResponse.json({ success: true, settings });
  } catch (err) {
    return NextResponse.json({ success: false, error: 'Failed' }, { status: 500 });
  }
}
