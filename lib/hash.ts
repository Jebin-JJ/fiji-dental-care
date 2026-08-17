import crypto from 'crypto';

/**
 * Hashes a password using Node's native crypto scrypt algorithm.
 * Returns a string formatted as "salt:hash"
 */
export function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString('hex');
  const hash = crypto.scryptSync(password, salt, 64).toString('hex');
  return `${salt}:${hash}`;
}

/**
 * Verifies a password against a stored "salt:hash" value.
 */
export function verifyPassword(password: string, storedValue: string): boolean {
  try {
    const [salt, key] = storedValue.split(':');
    if (!salt || !key) return false;
    const hash = crypto.scryptSync(password, salt, 64).toString('hex');
    return hash === key;
  } catch (error) {
    console.error('Password verification error:', error);
    return false;
  }
}
