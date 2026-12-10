import { createHmac, randomBytes, timingSafeEqual } from "node:crypto";
import { NextResponse } from "next/server";
import { store, type UserRow } from "@/db/store";
import { isDbConfigured } from "@/db";
import { DEMO_ACCOUNTS } from "@/data/demo-content";

export const SESSION_COOKIE = "gv_session";
const MAX_AGE_S = 60 * 60 * 24 * 7;
const IS_PROD = process.env.NODE_ENV === "production";

let devSecret: string | null = null;
function secret(): string {
  if (process.env.SESSION_SECRET) return process.env.SESSION_SECRET;
  if (IS_PROD && isDbConfigured) throw new Error("SESSION_SECRET must be set in production");
  return (devSecret ??= randomBytes(32).toString("hex"));
}

const sign = (data: string) => createHmac("sha256", secret()).update(data).digest("base64url");

export function createSessionToken(userId: string): string {
  const payload = Buffer.from(JSON.stringify({ uid: userId, exp: Date.now() + MAX_AGE_S * 1000 })).toString("base64url");
  return `${payload}.${sign(payload)}`;
}

function readToken(token: string | undefined): string | null {
  if (!token) return null;
  const [payload, sig] = token.split(".");
  if (!payload || !sig) return null;
  const expected = Buffer.from(sign(payload));
  const given = Buffer.from(sig);
  if (expected.length !== given.length || !timingSafeEqual(expected, given)) return null;
  try {
    const { uid, exp } = JSON.parse(Buffer.from(payload, "base64url").toString());
    return typeof uid === "string" && typeof exp === "number" && exp > Date.now() ? uid : null;
  } catch {
    return null;
  }
}

function cookieFrom(req: Request, name: string): string | undefined {
  const raw = req.headers.get("cookie");
  if (!raw) return undefined;
  for (const part of raw.split(";")) {
    const i = part.indexOf("=");
    if (i > 0 && part.slice(0, i).trim() === name) return decodeURIComponent(part.slice(i + 1).trim());
  }
  return undefined;
}

export function setSessionCookie(res: NextResponse, userId: string) {
  res.cookies.set(SESSION_COOKIE, createSessionToken(userId), {
    httpOnly: true,
    sameSite: "lax",
    secure: IS_PROD,
    path: "/",
    maxAge: MAX_AGE_S,
  });
}

export function clearSessionCookie(res: NextResponse) {
  res.cookies.set(SESSION_COOKIE, "", { httpOnly: true, sameSite: "lax", secure: IS_PROD, path: "/", maxAge: 0 });
}

export async function getSessionUser(req: Request): Promise<UserRow | null> {
  const uid = readToken(cookieFrom(req, SESSION_COOKIE));
  return uid ? store.findUserById(uid) : null;
}

export type AuthResult = { user: UserRow; res?: undefined } | { user?: undefined; res: NextResponse };

export async function requireUser(req: Request, role?: "teacher"): Promise<AuthResult> {
  const user = await getSessionUser(req);
  if (!user) return { res: NextResponse.json({ success: false, error: "Sign in required" }, { status: 401 }) };
  if (role && user.role !== role) {
    return { res: NextResponse.json({ success: false, error: `${role} role required` }, { status: 403 }) };
  }
  return { user };
}

/** Passwordless login for the three seeded demo profiles only; off in production-with-database unless opted in. */
export function demoLoginAllowed(): boolean {
  return process.env.ALLOW_DEMO_LOGIN === "1" || (process.env.ALLOW_DEMO_LOGIN !== "0" && !isDbConfigured);
}
export const isDemoEmail = (email: string) =>
  DEMO_ACCOUNTS.some((a) => a.email.toLowerCase() === email.toLowerCase());

// Tiny in-memory limiter (per instance). Only FAILED attempts count: 10 failures / 15 min per key,
// so a classroom behind one NAT signing in successfully is never throttled.
const failures = new Map<string, { n: number; reset: number }>();
const WINDOW_MS = 15 * 60_000;
export function tooManyFailures(key: string, max = 10): boolean {
  const f = failures.get(key);
  return !!f && f.reset > Date.now() && f.n >= max;
}
export function noteFailure(key: string) {
  const now = Date.now();
  const f = failures.get(key);
  if (!f || f.reset < now) failures.set(key, { n: 1, reset: now + WINDOW_MS });
  else f.n += 1;
  if (failures.size > 5000) for (const [k, v] of failures) if (v.reset < now) failures.delete(k);
}
export function clearFailures(key: string) {
  failures.delete(key);
}
