import { NextResponse } from "next/server";
import { store } from "@/db/store";
import { noteFailure, requireUser, tooManyFailures } from "@/lib/auth";

export const dynamic = "force-dynamic";

/** Student joins a class: `{ code }`. Teachers cannot join (they own classes). */
export async function POST(req: Request) {
  const auth = await requireUser(req);
  if (auth.res) return auth.res;
  if (auth.user.role !== "student") return NextResponse.json({ success: false, error: "Only students can join a class" }, { status: 403 });
  if (tooManyFailures(`join:${auth.user.id}`, 20)) return NextResponse.json({ success: false, error: "Too many attempts" }, { status: 429 });
  const body = await req.json().catch(() => ({}));
  const code = String(body?.code ?? "").trim().toUpperCase();
  const cls = code ? await store.findClassByCode(code) : null;
  if (!cls) noteFailure(`join:${auth.user.id}`);
  if (!cls) return NextResponse.json({ success: false, error: "No class with that code" }, { status: 404 });
  await store.addClassMember(cls.id, auth.user.id);
  return NextResponse.json({ success: true, class: { id: cls.id, name: cls.name } });
}
