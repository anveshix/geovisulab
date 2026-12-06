import { NextResponse } from "next/server";
import { store, type UserRow } from "@/db/store";
import { hashPassword, verifyPassword } from "@/lib/password";
import {
  clearSessionCookie,
  demoLoginAllowed,
  getSessionUser,
  clearFailures,
  isDemoEmail,
  noteFailure,
  tooManyFailures,
  setSessionCookie,
} from "@/lib/auth";

export const dynamic = "force-dynamic";

const strip = ({ password: _p, ...rest }: UserRow) => rest;
const slugify = (e: string) => e.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 40);
const fail = (error: string, status: number) => NextResponse.json({ success: false, error }, { status });
const ok = (user: UserRow, extra: object = {}, status = 200) => {
  const res = NextResponse.json({ success: true, user: strip(user), ...extra }, { status });
  setSessionCookie(res, user.id);
  return res;
};

/** `GET /api/auth` — the signed-in user (from the session cookie) and whether demo login is on. 401 if none. */
export async function GET(req: Request) {
  const user = await getSessionUser(req);
  if (!user) return NextResponse.json({ success: false, error: "Not signed in", demoLogin: demoLoginAllowed() }, { status: 401 });
  return NextResponse.json({ success: true, user: strip(user), demoLogin: demoLoginAllowed() });
}

/**
 * `POST /api/auth` — `{ action: "login" | "register" | "logout", email, password, ... }`.
 * Sets an HttpOnly signed session cookie. Teacher registration needs TEACHER_INVITE_CODE.
 * Passwordless login is limited to the seeded demo profiles and only while demo login is enabled.
 */
export async function POST(req: Request) {
  let body: Record<string, unknown> = {};
  try {
    body = await req.json();
  } catch {
    return fail("Invalid JSON", 400);
  }
  const action = String(body.action ?? "login");

  if (action === "logout") {
    const res = NextResponse.json({ success: true });
    clearSessionCookie(res);
    return res;
  }

  const email = String(body.email ?? "").trim().toLowerCase().slice(0, 254);
  const password = typeof body.password === "string" ? body.password : "";
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return fail("A valid email is required", 400);
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "local";
  const rlKey = `${action}:${ip}:${email}`;
  if (tooManyFailures(rlKey)) return fail("Too many attempts. Try again in 15 minutes.", 429);

  try {
    if (action === "login") {
      const user = await store.findUserByEmail(email);
      const demoOk = !password && demoLoginAllowed() && isDemoEmail(email);
      if (!user || !(demoOk || verifyPassword(password, user.password))) {
        noteFailure(rlKey);
        return fail("Wrong email or password", 401);
      }
      clearFailures(rlKey);
      return ok(user);
    }

    if (action === "register") {
      if (password.length < 8 || password.length > 200) return fail("Password must be 8–200 characters", 400);
      if (await store.findUserByEmail(email)) return fail("An account with that email already exists", 409);
      const wantsTeacher = body.role === "teacher";
      const invite = process.env.TEACHER_INVITE_CODE;
      if (wantsTeacher && (!invite || body.inviteCode !== invite)) return fail("Invalid teacher invite code", 403);
      const created = await store.createUser({
        id: `user-${slugify(email)}-${Date.now().toString(36).slice(-4)}`,
        name: String(body.name ?? "").trim().slice(0, 80) || "CBSE Scholar",
        email,
        password: hashPassword(password),
        role: wantsTeacher ? "teacher" : "student",
        classGrade: body.classGrade === "12" ? "12" : "11",
        schoolName: String(body.schoolName ?? "").trim().slice(0, 120) || null,
      });
      return ok(created, {}, 201);
    }
    return fail(`Unknown action "${action}"`, 400);
  } catch (error) {
    console.error("POST /api/auth error:", error);
    return fail("Authentication request failed", 500);
  }
}
