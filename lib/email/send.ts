import nodemailer from 'nodemailer';
import { prisma } from '@/lib/db';
import { globalSettingsDefaults } from '@/lib/cms-defaults';
import { getSmtpConfig, missingConfig, type SmtpConfig } from './settings';
import {
  dentistNotificationEmail,
  patientAcknowledgementEmail,
  type AppointmentEmailData,
  type ClinicInfo,
} from './templates';

export type DeliveryStatus = 'Sent' | 'Failed' | 'NotConfigured' | 'Skipped';

function createTransport(cfg: SmtpConfig) {
  return nodemailer.createTransport({
    host: cfg.host,
    port: cfg.port,
    secure: cfg.secure,
    auth: cfg.user ? { user: cfg.user, pass: cfg.password ?? '' } : undefined,
    // Keep well inside serverless time limits; a slow server is reported as a failure.
    connectionTimeout: 10_000,
    greetingTimeout: 10_000,
    socketTimeout: 15_000,
  });
}

/**
 * Short, admin-readable reason for a failed send. Never includes the password.
 * Logged server-side and shown only inside the authenticated admin panel.
 */
function describeError(err: unknown): string {
  const e = err as { code?: string; responseCode?: number; response?: string; message?: string };
  if (e?.code === 'EAUTH') return 'SMTP login failed: check the username and password (Gmail and Outlook need an app password).';
  if (e?.code === 'ETIMEDOUT' || e?.code === 'ECONNECTION' || e?.code === 'ESOCKET')
    return `Could not connect to the SMTP server (${e.code}). Check the host, port and SSL setting.`;
  if (e?.code === 'EENVELOPE') return `The server rejected a sender or recipient address: ${e.response ?? e.message ?? ''}`.trim();
  const detail = e?.response || e?.message || 'Unknown error';
  return `SMTP error${e?.responseCode ? ` ${e.responseCode}` : ''}: ${String(detail).slice(0, 300)}`;
}

async function getClinicInfo(): Promise<ClinicInfo> {
  const s = await prisma.globalSettings.findFirst().catch(() => null);
  return {
    clinicName: s?.clinicName || globalSettingsDefaults.clinicName,
    phone: s?.phone || globalSettingsDefaults.phone,
    address: s?.address || globalSettingsDefaults.address,
  };
}

function fromHeader(cfg: SmtpConfig) {
  return { name: cfg.fromName || 'Fiji Dental Care', address: cfg.fromEmail };
}

export interface NotifyResult {
  dentist: DeliveryStatus;
  patient: DeliveryStatus;
}

/**
 * Sends the dentist notification (and, if enabled, the patient acknowledgement)
 * for an appointment, and records the outcome on the appointment row.
 *
 * Never throws: failures are logged, stored on the appointment, and raised as an
 * admin notification so they can be retried from the appointment page.
 *
 * @param opts.patient  false = don't (re)send the patient acknowledgement
 */
export async function sendAppointmentEmails(
  appointmentId: string,
  opts: { patient?: boolean } = {},
): Promise<NotifyResult> {
  const appt = await prisma.appointment.findUnique({ where: { id: appointmentId } });
  if (!appt) return { dentist: 'Failed', patient: 'Skipped' };

  const cfg = await getSmtpConfig().catch((err) => {
    console.error('[Email] Could not read SMTP settings:', err);
    return null;
  });
  const missing = missingConfig(cfg);

  if (!cfg || missing.length > 0) {
    const reason = `Email not configured: ${missing.join(', ')}.`;
    console.warn(`[Email] ${appt.bookingId}: ${reason}`);
    await prisma.appointment.update({
      where: { id: appt.id },
      data: {
        dentistEmailStatus: 'NotConfigured',
        dentistEmailError: reason,
        patientEmailStatus: appt.patientEmailStatus === 'Sent' ? 'Sent' : 'Skipped',
      },
    });
    return { dentist: 'NotConfigured', patient: 'Skipped' };
  }

  const data: AppointmentEmailData = {
    bookingId: appt.bookingId,
    name: appt.name,
    email: appt.email,
    phone: appt.phone,
    service: appt.service,
    date: appt.date,
    time: appt.time,
    notes: appt.notes,
    createdAt: appt.createdAt,
  };
  const clinic = await getClinicInfo();
  const transport = createTransport(cfg);

  const dentistMail = dentistNotificationEmail(data, clinic);
  const sendDentist = transport.sendMail({
    from: fromHeader(cfg),
    to: cfg.notifyEmail,
    replyTo: { name: appt.name, address: appt.email },
    subject: dentistMail.subject,
    html: dentistMail.html,
    text: dentistMail.text,
  });

  const wantPatient = cfg.sendPatientAck && opts.patient !== false && appt.patientEmailStatus !== 'Sent';
  const patientMail = patientAcknowledgementEmail(data, clinic);
  const sendPatient = wantPatient
    ? transport.sendMail({
        from: fromHeader(cfg),
        to: { name: appt.name, address: appt.email },
        replyTo: cfg.notifyEmail,
        subject: patientMail.subject,
        html: patientMail.html,
        text: patientMail.text,
      })
    : null;

  const [dentistRes, patientRes] = await Promise.allSettled([sendDentist, sendPatient ?? Promise.resolve(null)]);
  transport.close();

  const dentist: DeliveryStatus = dentistRes.status === 'fulfilled' ? 'Sent' : 'Failed';
  const patient: DeliveryStatus = !wantPatient
    ? appt.patientEmailStatus === 'Sent'
      ? 'Sent'
      : 'Skipped'
    : patientRes.status === 'fulfilled'
      ? 'Sent'
      : 'Failed';

  const dentistError = dentistRes.status === 'rejected' ? describeError(dentistRes.reason) : null;
  if (dentistRes.status === 'rejected') {
    console.error(`[Email] Dentist notification failed for ${appt.bookingId}:`, dentistRes.reason);
  }
  if (wantPatient && patientRes.status === 'rejected') {
    console.error(`[Email] Patient acknowledgement failed for ${appt.bookingId}:`, patientRes.reason);
  }

  await prisma.appointment.update({
    where: { id: appt.id },
    data: {
      dentistEmailStatus: dentist,
      dentistEmailError: dentistError,
      dentistEmailSentAt: dentist === 'Sent' ? new Date() : appt.dentistEmailSentAt,
      emailAttempts: { increment: 1 },
      patientEmailStatus: patient,
    },
  });

  if (dentist === 'Failed') {
    await prisma.notification
      .create({
        data: {
          type: 'EMAIL_FAILED',
          description: `Email notification failed for ${appt.name} (${appt.bookingId}). Open the appointment to retry.`,
          referenceId: appt.id,
          referenceType: 'APPOINTMENT',
        },
      })
      .catch((err) => console.error('[Email] Could not record failure notification:', err));
  }

  return { dentist, patient };
}

/** Sends a test message to the configured recipient. Returns an error message, or null on success. */
export async function sendTestEmail(): Promise<string | null> {
  const cfg = await getSmtpConfig();
  const missing = missingConfig(cfg ? { ...cfg, enabled: true } : null);
  if (!cfg || missing.length > 0) return `Save these settings first: ${missing.join(', ')}.`;

  const clinic = await getClinicInfo();
  const transport = createTransport(cfg);
  try {
    await transport.sendMail({
      from: fromHeader(cfg),
      to: cfg.notifyEmail,
      subject: `Test email – ${clinic.clinicName}`,
      text: `This is a test email from the ${clinic.clinicName} website.\n\nIf you can read this, appointment notifications will be delivered to ${cfg.notifyEmail}.`,
      html: `<p style="font-family:Arial,sans-serif;font-size:14px;color:#2B170F;">This is a test email from the <strong>${clinic.clinicName.replace(/[<>&]/g, '')}</strong> website.</p><p style="font-family:Arial,sans-serif;font-size:14px;color:#2B170F;">If you can read this, appointment notifications will be delivered to this inbox.</p>`,
    });
    return null;
  } catch (err) {
    console.error('[Email] Test email failed:', err);
    return describeError(err);
  } finally {
    transport.close();
  }
}
