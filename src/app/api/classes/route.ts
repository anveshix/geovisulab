import { NextResponse } from "next/server";
import { store } from "@/db/store";
import { requireUser } from "@/lib/auth";
import { newClassCode } from "@/lib/classes";
import { withIdempotency } from "@/lib/idempotency";

export const dynamic = "force-dynamic";

/** Teacher: their classes (with roster size + assignments). Student: classes they joined. */
export async function GET(req: Request) {
  const auth = await requireUser(req);
  if (auth.res) return auth.res;
  const u = auth.user;
  const rows = u.role === "teacher" ? await store.listClassesForTeacher(u.id) : await store.listClassesForStudent(u.id);
  const classes = await Promise.all(
    rows.map(async (c) => ({
      id: c.id,
      name: c.name,
      ...(u.role === "teacher" ? { code: c.code } : {}),
      memberCount: (await store.listClassMembers(c.id)).length,
      assignments: await store.listAssignments(c.id),
    })),
  );
  return NextResponse.json({ success: true, classes });
}

/**
 * Teacher: create a class `{ name }`; returns a join code.
 * A retried request carrying the same `Idempotency-Key` replays the first response instead of creating
 * a second class. No payload-derived fallback key: a teacher may legitimately create two classes with
 * the same name, and a derived key would silently swallow the second one.
 */
export async function POST(req: Request) {
  const auth = await requireUser(req, "teacher");
  if (auth.res) return auth.res;
  return withIdempotency(req, { userId: auth.user.id, scope: "create_class" }, async (body) => {
    const name = String(body?.name ?? "").trim().slice(0, 80);
    if (!name) return NextResponse.json({ success: false, error: "Class name is required" }, { status: 400 });
    for (let i = 0; i < 5; i++) {
      const code = newClassCode();
      if (await store.findClassByCode(code)) continue;
      const created = await store.createClass({ id: `cls-${Date.now().toString(36)}-${code}`, teacherId: auth.user.id, name, code });
      return NextResponse.json({ success: true, class: created }, { status: 201 });
    }
    return NextResponse.json({ success: false, error: "Could not allocate a class code" }, { status: 500 });
  });
}
