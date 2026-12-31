/**
 * HTML + plain-text emails for appointment requests.
 * Table layout with inline styles so they render in Gmail, Outlook and Apple Mail.
 * Every user-supplied value goes through esc() before it is placed in HTML.
 */

export interface AppointmentEmailData {
  bookingId: string;
  name: string;
  email: string;
  phone: string;
  service: string;
  date: string; // YYYY-MM-DD
  time: string; // "4:00 PM"
  notes: string | null;
  createdAt: Date;
}

export interface ClinicInfo {
  clinicName: string;
  phone: string;
  address: string;
}

const C = {
  deep: '#1D0F0A',
  brown: '#2B170F',
  brownSoft: '#3A2519',
  gold: '#C9A15B',
  champagne: '#D8B875',
  cream: '#F7F0E5',
  paper: '#FBF7F0',
  text: '#2B170F',
  muted: '#6B5444',
  line: '#E7DCCB',
};

const FONT = "Georgia, 'Times New Roman', serif";
const SANS = "'Segoe UI', Helvetica, Arial, sans-serif";

export function esc(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/** "2027-01-05" → "Tuesday, 5 January 2027" */
export function formatApptDate(date: string): string {
  const [y, m, d] = date.split('-').map(Number);
  if (!y || !m || !d) return date;
  return new Intl.DateTimeFormat('en-IN', {
    weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC',
  }).format(new Date(Date.UTC(y, m - 1, d)));
}

/** Submission time in clinic time, e.g. "31 Dec 2026, 4:05 pm IST". */
export function formatSubmitted(at: Date): string {
  return `${new Intl.DateTimeFormat('en-IN', {
    day: 'numeric', month: 'short', year: 'numeric', hour: 'numeric', minute: '2-digit', timeZone: 'Asia/Kolkata',
  }).format(at)} IST`;
}

function formatPhone(phone: string): string {
  return /^\d{10}$/.test(phone) ? `+91 ${phone.slice(0, 5)} ${phone.slice(5)}` : phone;
}

function layout(opts: { preheader: string; eyebrow: string; heading: string; body: string; clinic: ClinicInfo }): string {
  const { preheader, eyebrow, heading, body, clinic } = opts;
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="light">
<title>${esc(heading)}</title>
</head>
<body style="margin:0;padding:0;background:${C.cream};">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;">${esc(preheader)}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:${C.cream};">
  <tr><td align="center" style="padding:32px 12px;">
    <table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" style="width:100%;max-width:600px;background:${C.paper};border:1px solid ${C.line};border-radius:14px;overflow:hidden;">
      <tr><td style="background:${C.brown};padding:28px 32px;border-bottom:3px solid ${C.gold};">
        <p style="margin:0;font-family:${FONT};font-size:22px;line-height:1.2;color:${C.cream};">${esc(clinic.clinicName)}</p>
        <p style="margin:6px 0 0;font-family:${SANS};font-size:11px;letter-spacing:2px;text-transform:uppercase;color:${C.champagne};">${esc(eyebrow)}</p>
      </td></tr>
      <tr><td style="padding:32px 32px 8px;">
        <h1 style="margin:0 0 16px;font-family:${FONT};font-size:26px;line-height:1.25;font-weight:normal;color:${C.text};">${esc(heading)}</h1>
        ${body}
      </td></tr>
      <tr><td style="padding:24px 32px 28px;border-top:1px solid ${C.line};">
        <p style="margin:0;font-family:${SANS};font-size:12px;line-height:1.6;color:${C.muted};">
          <strong style="color:${C.text};">${esc(clinic.clinicName)}</strong><br>
          ${esc(clinic.address)}<br>
          ${esc(clinic.phone)}
        </p>
      </td></tr>
    </table>
  </td></tr>
</table>
</body>
</html>`;
}

function detailRows(rows: [string, string][]): string {
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border:1px solid ${C.line};border-radius:10px;border-collapse:separate;overflow:hidden;margin:0 0 20px;">
${rows
  .map(
    ([label, value], i) => `  <tr>
    <td style="width:38%;padding:12px 16px;font-family:${SANS};font-size:11px;letter-spacing:1px;text-transform:uppercase;color:${C.muted};background:${i % 2 ? C.paper : '#F3EADC'};vertical-align:top;">${esc(label)}</td>
    <td style="padding:12px 16px;font-family:${SANS};font-size:14px;line-height:1.5;color:${C.text};background:${i % 2 ? C.paper : '#F3EADC'};vertical-align:top;">${value}</td>
  </tr>`,
  )
  .join('\n')}
</table>`;
}

const p = (html: string) =>
  `<p style="margin:0 0 16px;font-family:${SANS};font-size:14px;line-height:1.65;color:${C.text};">${html}</p>`;

// ─── Dentist notification ──────────────────────────────────────────────────

export function dentistNotificationEmail(a: AppointmentEmailData, clinic: ClinicInfo) {
  const subject = `New Appointment Request – ${clinic.clinicName}`;
  const date = formatApptDate(a.date);
  const submitted = formatSubmitted(a.createdAt);
  const phone = formatPhone(a.phone);
  const telHref = `tel:+91${a.phone}`;

  const rows: [string, string][] = [
    ['Patient name', `<strong>${esc(a.name)}</strong>`],
    ['Email', `<a href="mailto:${esc(a.email)}" style="color:${C.brown};">${esc(a.email)}</a>`],
    ['Phone', `<a href="${esc(telHref)}" style="color:${C.brown};">${esc(phone)}</a>`],
    ['Treatment', esc(a.service)],
    ['Preferred date', esc(date)],
    ['Preferred time', esc(a.time)],
    ['Message', a.notes ? esc(a.notes).replace(/\n/g, '<br>') : `<span style="color:${C.muted};">No message</span>`],
    ['Submitted', esc(submitted)],
    ['Reference', `<span style="font-family:Consolas,Menlo,monospace;">${esc(a.bookingId)}</span>`],
  ];

  const body = `
${p(`A patient has requested an appointment on the website. The request is <strong>pending</strong> until you or the clinic team confirm it.`)}
${detailRows(rows)}
<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin:0 0 20px;">
  <tr>
    <td style="background:${C.gold};border-radius:999px;">
      <a href="${esc(telHref)}" style="display:inline-block;padding:12px 22px;font-family:${SANS};font-size:13px;font-weight:bold;color:${C.deep};text-decoration:none;">Call ${esc(a.name.split(' ')[0])}</a>
    </td>
    <td style="width:10px;"></td>
    <td style="border:1px solid ${C.gold};border-radius:999px;">
      <a href="mailto:${esc(a.email)}" style="display:inline-block;padding:11px 22px;font-family:${SANS};font-size:13px;font-weight:bold;color:${C.brown};text-decoration:none;">Reply by email</a>
    </td>
  </tr>
</table>
${p(`<span style="font-size:12px;color:${C.muted};">Confirm or reschedule this request in the admin panel under Appointments. Replying to this email goes to the patient.</span>`)}`;

  const html = layout({
    preheader: `${a.name} · ${a.service} · ${date}, ${a.time}`,
    eyebrow: 'Appointment request',
    heading: 'New Appointment Request',
    body,
    clinic,
  });

  const text = [
    'New Appointment Request',
    '',
    `Patient name:   ${a.name}`,
    `Email:          ${a.email}`,
    `Phone:          ${phone}`,
    `Treatment:      ${a.service}`,
    `Preferred date: ${date}`,
    `Preferred time: ${a.time}`,
    `Message:        ${a.notes || '-'}`,
    `Submitted:      ${submitted}`,
    `Reference:      ${a.bookingId}`,
    '',
    'This request is pending until it is confirmed in the admin panel.',
  ].join('\n');

  return { subject, html, text };
}

// ─── Patient acknowledgement ───────────────────────────────────────────────

export function patientAcknowledgementEmail(a: AppointmentEmailData, clinic: ClinicInfo) {
  const subject = `Appointment Request Received – ${clinic.clinicName}`;
  const date = formatApptDate(a.date);
  const firstName = a.name.split(' ')[0];

  const rows: [string, string][] = [
    ['Treatment', esc(a.service)],
    ['Requested date', esc(date)],
    ['Requested time', esc(a.time)],
    ['Reference', `<span style="font-family:Consolas,Menlo,monospace;">${esc(a.bookingId)}</span>`],
  ];

  const body = `
${p(`Dear ${esc(firstName)},`)}
${p(`Thank you for choosing ${esc(clinic.clinicName)}. We have <strong>received your appointment request</strong>. This is not yet a confirmed booking: our team will contact you by phone or WhatsApp to confirm the date and time.`)}
${detailRows(rows)}
${p(`If you need to change anything, or your dental concern is urgent, please call us on <a href="tel:${esc(clinic.phone.replace(/[^\d+]/g, ''))}" style="color:${C.brown};font-weight:bold;">${esc(clinic.phone)}</a>.`)}
${p(`Warm regards,<br>The team at ${esc(clinic.clinicName)}`)}`;

  const html = layout({
    preheader: `We've received your request for ${date}, ${a.time}. We'll contact you to confirm.`,
    eyebrow: 'Request received',
    heading: 'We’ve received your request',
    body,
    clinic,
  });

  const text = [
    `Dear ${firstName},`,
    '',
    `Thank you for choosing ${clinic.clinicName}. We have received your appointment request.`,
    'This is not yet a confirmed booking: our team will contact you by phone or WhatsApp to confirm the date and time.',
    '',
    `Treatment:      ${a.service}`,
    `Requested date: ${date}`,
    `Requested time: ${a.time}`,
    `Reference:      ${a.bookingId}`,
    '',
    `If you need to change anything or your concern is urgent, call us on ${clinic.phone}.`,
    '',
    `Warm regards,`,
    `The team at ${clinic.clinicName}`,
    clinic.address,
  ].join('\n');

  return { subject, html, text };
}
