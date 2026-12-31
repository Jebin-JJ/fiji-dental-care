import { prisma } from '@/lib/db';
import { decryptSecret, encryptSecret } from './crypto';

/** Full SMTP configuration, including the decrypted password. Server use only. */
export interface SmtpConfig {
  enabled: boolean;
  host: string;
  port: number;
  secure: boolean;
  user: string;
  password: string | null;
  fromEmail: string;
  fromName: string;
  notifyEmail: string;
  sendPatientAck: boolean;
}

/** What the admin UI may see: never the password itself. */
export interface PublicEmailSettings {
  enabled: boolean;
  smtpHost: string;
  smtpPort: number;
  smtpSecure: boolean;
  smtpUser: string;
  hasPassword: boolean;
  /** True when a password is stored but can't be decrypted (secret key changed). */
  passwordUnreadable: boolean;
  fromEmail: string;
  fromName: string;
  notifyEmail: string;
  sendPatientAck: boolean;
  isComplete: boolean;
}

export const EMAIL_RE = /^[^\s@<>()",;:]+@[^\s@<>()",;:]+\.[^\s@<>()",;:]+$/;

async function getRow() {
  return prisma.emailSettings.findFirst();
}

export async function getSmtpConfig(): Promise<SmtpConfig | null> {
  const row = await getRow();
  if (!row) return null;
  return {
    enabled: row.enabled,
    host: row.smtpHost,
    port: row.smtpPort,
    secure: row.smtpSecure,
    user: row.smtpUser,
    password: decryptSecret(row.smtpPasswordEnc),
    fromEmail: row.fromEmail,
    fromName: row.fromName,
    notifyEmail: row.notifyEmail,
    sendPatientAck: row.sendPatientAck,
  };
}

/** Missing pieces that stop email from being sent, in plain words. Empty = ready. */
export function missingConfig(cfg: SmtpConfig | null): string[] {
  if (!cfg) return ['SMTP settings have not been saved'];
  const missing: string[] = [];
  if (!cfg.enabled) missing.push('email notifications are switched off');
  if (!cfg.host) missing.push('SMTP host');
  if (!cfg.port) missing.push('SMTP port');
  if (!cfg.fromEmail) missing.push('sender email');
  if (!cfg.notifyEmail) missing.push('notification recipient email');
  if (cfg.user && !cfg.password) missing.push('SMTP password');
  return missing;
}

export async function getPublicEmailSettings(): Promise<PublicEmailSettings> {
  const row = await getRow();
  const cfg = await getSmtpConfig();
  return {
    enabled: row?.enabled ?? false,
    smtpHost: row?.smtpHost ?? '',
    smtpPort: row?.smtpPort ?? 587,
    smtpSecure: row?.smtpSecure ?? false,
    smtpUser: row?.smtpUser ?? '',
    hasPassword: !!row?.smtpPasswordEnc,
    passwordUnreadable: !!row?.smtpPasswordEnc && !cfg?.password,
    fromEmail: row?.fromEmail ?? '',
    fromName: row?.fromName ?? 'Fiji Dental Care',
    notifyEmail: row?.notifyEmail ?? '',
    sendPatientAck: row?.sendPatientAck ?? true,
    isComplete: missingConfig(cfg).length === 0,
  };
}

export interface EmailSettingsInput {
  enabled: boolean;
  smtpHost: string;
  smtpPort: number;
  smtpSecure: boolean;
  smtpUser: string;
  /** undefined/empty = keep the stored password; clearPassword removes it. */
  smtpPassword?: string;
  clearPassword?: boolean;
  fromEmail: string;
  fromName: string;
  notifyEmail: string;
  sendPatientAck: boolean;
}

/** Validates raw JSON from the admin form. Returns an error message or the clean input. */
export function parseEmailSettingsInput(raw: unknown): { error: string } | { data: EmailSettingsInput } {
  if (!raw || typeof raw !== 'object') return { error: 'Invalid request.' };
  const r = raw as Record<string, unknown>;
  const str = (v: unknown, max = 200) => (typeof v === 'string' ? v.trim().slice(0, max) : '');
  const bool = (v: unknown) => v === true;

  const data: EmailSettingsInput = {
    enabled: bool(r.enabled),
    smtpHost: str(r.smtpHost),
    smtpPort: Number(r.smtpPort),
    smtpSecure: bool(r.smtpSecure),
    smtpUser: str(r.smtpUser),
    smtpPassword: typeof r.smtpPassword === 'string' ? r.smtpPassword.slice(0, 500) : undefined,
    clearPassword: bool(r.clearPassword),
    fromEmail: str(r.fromEmail).toLowerCase(),
    fromName: str(r.fromName, 100).replace(/[\r\n"<>]/g, ''),
    notifyEmail: str(r.notifyEmail).toLowerCase(),
    sendPatientAck: bool(r.sendPatientAck),
  };

  if (data.smtpHost && !/^[a-z0-9.-]+$/i.test(data.smtpHost)) return { error: 'SMTP host should look like smtp.example.com.' };
  if (!Number.isInteger(data.smtpPort) || data.smtpPort < 1 || data.smtpPort > 65535) return { error: 'SMTP port must be a number between 1 and 65535.' };
  if (data.fromEmail && !EMAIL_RE.test(data.fromEmail)) return { error: 'Sender email is not a valid email address.' };
  if (data.notifyEmail && !EMAIL_RE.test(data.notifyEmail)) return { error: 'Notification recipient is not a valid email address.' };
  if (data.enabled) {
    if (!data.smtpHost) return { error: 'Enter the SMTP host to switch on email notifications.' };
    if (!data.fromEmail) return { error: 'Enter the sender email to switch on email notifications.' };
    if (!data.notifyEmail) return { error: 'Enter the notification recipient email to switch on email notifications.' };
  }
  return { data };
}

export async function saveEmailSettings(input: EmailSettingsInput): Promise<void> {
  const row = await getRow();
  const values = {
    enabled: input.enabled,
    smtpHost: input.smtpHost,
    smtpPort: input.smtpPort,
    smtpSecure: input.smtpSecure,
    smtpUser: input.smtpUser,
    fromEmail: input.fromEmail,
    fromName: input.fromName || 'Fiji Dental Care',
    notifyEmail: input.notifyEmail,
    sendPatientAck: input.sendPatientAck,
    ...(input.clearPassword
      ? { smtpPasswordEnc: null }
      : input.smtpPassword
        ? { smtpPasswordEnc: encryptSecret(input.smtpPassword) }
        : {}),
  };
  if (row) {
    await prisma.emailSettings.update({ where: { id: row.id }, data: values });
  } else {
    await prisma.emailSettings.create({ data: values });
  }
}
