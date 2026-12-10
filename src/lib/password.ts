import { randomBytes, scryptSync, timingSafeEqual } from "node:crypto";

const PREFIX = "scrypt$";

export function hashPassword(plain: string): string {
  const salt = randomBytes(16);
  const hash = scryptSync(plain, salt, 64);
  return `${PREFIX}${salt.toString("hex")}$${hash.toString("hex")}`;
}

/** Accepts scrypt hashes; legacy plaintext rows are compared in constant time (and should be rehashed). */
export function verifyPassword(plain: string, stored: string | undefined | null): boolean {
  if (!stored) return false;
  if (stored.startsWith(PREFIX)) {
    const [, saltHex, hashHex] = stored.split("$");
    if (!saltHex || !hashHex) return false;
    const expected = Buffer.from(hashHex, "hex");
    const actual = scryptSync(plain, Buffer.from(saltHex, "hex"), expected.length);
    return timingSafeEqual(actual, expected);
  }
  const a = Buffer.from(plain);
  const b = Buffer.from(stored);
  return a.length === b.length && timingSafeEqual(a, b);
}
