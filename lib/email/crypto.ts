import crypto from 'crypto';

/**
 * Symmetric encryption for secrets stored in the database (the SMTP password).
 *
 * AES-256-GCM with a key derived from SETTINGS_ENCRYPTION_KEY, falling back to
 * AUTH_SECRET. If that secret changes, stored secrets can no longer be
 * decrypted and the SMTP password must be re-entered in the admin settings.
 */
function getKey(): Buffer {
  const secret = process.env.SETTINGS_ENCRYPTION_KEY || process.env.AUTH_SECRET;
  if (!secret) {
    throw new Error('SETTINGS_ENCRYPTION_KEY or AUTH_SECRET must be set to store encrypted settings.');
  }
  return crypto.createHash('sha256').update(`fdc-settings:${secret}`).digest();
}

/** Returns "iv.tag.ciphertext", each part base64. */
export function encryptSecret(plain: string): string {
  const iv = crypto.randomBytes(12);
  const cipher = crypto.createCipheriv('aes-256-gcm', getKey(), iv);
  const enc = Buffer.concat([cipher.update(plain, 'utf8'), cipher.final()]);
  const tag = cipher.getAuthTag();
  return [iv, tag, enc].map((b) => b.toString('base64')).join('.');
}

/** Returns null if the value is missing or can't be decrypted with the current key. */
export function decryptSecret(stored: string | null | undefined): string | null {
  if (!stored) return null;
  try {
    const [iv, tag, enc] = stored.split('.').map((p) => Buffer.from(p, 'base64'));
    const decipher = crypto.createDecipheriv('aes-256-gcm', getKey(), iv);
    decipher.setAuthTag(tag);
    return Buffer.concat([decipher.update(enc), decipher.final()]).toString('utf8');
  } catch {
    return null;
  }
}
