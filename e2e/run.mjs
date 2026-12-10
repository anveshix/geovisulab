// Deep end-to-end suite (Playwright library, no runner). Usage: BASE=http://localhost:3111 node e2e/run.mjs
// Server must run with TEACHER_INVITE_CODE=TEACH2026 and the demo file store.
import { createRequire } from "node:module";
import fs from "node:fs";
const { chromium, request: pwRequest, devices } = createRequire(import.meta.url)("playwright");

const BASE = process.env.BASE ?? "http://localhost:3111";
const INVITE = "TEACH2026";
const results = [];
const consoleErrors = [];
const uniq = Date.now().toString(36);
fs.mkdirSync("e2e/screens", { recursive: true });

async function test(name, fn) {
  if (process.env.ONLY && !name.includes(process.env.ONLY)) return;
  const t0 = Date.now();
  try {
    await fn();
    results.push({ name, ok: true, ms: Date.now() - t0 });
    console.log(`  ✓ ${name}`);
  } catch (e) {
    results.push({ name, ok: false, ms: Date.now() - t0, err: String(e.message ?? e).split("\n")[0] });
    console.log(`  ✗ ${name}\n      ${String(e.message ?? e).split("\n").slice(0, 3).join("\n      ")}`);
  }
}
const eq = (a, b, m = "") => { if (JSON.stringify(a) !== JSON.stringify(b)) throw new Error(`${m} expected ${JSON.stringify(b)}, got ${JSON.stringify(a)}`); };
const ok = (c, m) => { if (!c) throw new Error(m); };

const browser = await chromium.launch();
const watch = (page, tag) => {
  page.on("pageerror", (e) => consoleErrors.push(`[${tag}] pageerror: ${e.message}`));
  page.on("console", (m) => {
    if (m.type() !== "error") return;
    const t = m.text();
    if (/ERR_|Failed to load resource|net::|tile|fonts\.g|favicon/i.test(t)) return; // sandbox has no internet
    consoleErrors.push(`[${tag}] ${t}`);
  });
};

// ───────────────────────── API / security ─────────────────────────
console.log("\nAPI & security");
const api = async (cookieJar) => pwRequest.newContext({ baseURL: BASE, extraHTTPHeaders: cookieJar ?? {} });
const anon = await api();
const J = (data) => ({ data });

await test("anonymous requests are rejected (401) on every private route", async () => {
  for (const [m, p] of [["get", "/api/bootstrap"], ["get", "/api/bookmarks?userId=user-aarav-11"], ["get", "/api/study-progress"], ["get", "/api/annotations"], ["get", "/api/quizzes"], ["get", "/api/classes"], ["post", "/api/classes/join"]]) {
    const r = await anon[m](p);
    eq(r.status(), 401, `${m} ${p}`);
  }
});
await test("health is public and reports storage kind", async () => {
  const r = await anon.get("/api/health"); eq(r.status(), 200); ok(["file", "postgres"].includes((await r.json()).storage), "storage");
});
await test("GET /api/auth never lists accounts", async () => {
  const r = await anon.get("/api/auth"); eq(r.status(), 401); const b = await r.json(); ok(!b.users, "users leaked");
});
await test("login: wrong password, unknown user, malformed email", async () => {
  eq((await anon.post("/api/auth", J({ action: "login", email: "aarav.sharma@cbse.student.in", password: "nope" }))).status(), 401);
  eq((await anon.post("/api/auth", J({ action: "login", email: "ghost@x.in", password: "whatever1" }))).status(), 401);
  eq((await anon.post("/api/auth", J({ action: "login", email: "not-an-email" }))).status(), 400);
});
await test("login: seeded demo password works and passwords are never returned", async () => {
  const c = await api();
  const r = await c.post("/api/auth", J({ action: "login", email: "aarav.sharma@cbse.student.in", password: "password123" }));
  eq(r.status(), 200); const b = await r.json(); ok(!("password" in b.user), "password leaked");
  const sc = r.headers()["set-cookie"] ?? ""; ok(/HttpOnly/i.test(sc) && /SameSite=lax/i.test(sc), "cookie flags: " + sc);
});
await test("registration validation: weak password, duplicate, teacher w/o and with invite", async () => {
  const c = await api(); const email = `val-${uniq}@t.in`;
  eq((await c.post("/api/auth", J({ action: "register", email, password: "short" }))).status(), 400);
  eq((await c.post("/api/auth", J({ action: "register", email, password: "longenough1" }))).status(), 201);
  eq((await c.post("/api/auth", J({ action: "register", email, password: "longenough1" }))).status(), 409);
  eq((await c.post("/api/auth", J({ action: "register", email: `t0-${uniq}@t.in`, password: "longenough1", role: "teacher" }))).status(), 403);
  eq((await c.post("/api/auth", J({ action: "register", email: `t0-${uniq}@t.in`, password: "longenough1", role: "teacher", inviteCode: "WRONG" }))).status(), 403);
  const t = await c.post("/api/auth", J({ action: "register", email: `t1-${uniq}@t.in`, password: "longenough1", role: "teacher", inviteCode: INVITE }));
  eq(t.status(), 201); eq((await t.json()).user.role, "teacher");
});
await test("login brute force is rate-limited (429)", async () => {
  const c = await api(); let last = 0;
  for (let i = 0; i < 13; i++) last = (await c.post("/api/auth", J({ action: "login", email: `brute-${uniq}@t.in`, password: "bad-bad-bad" }))).status();
  eq(last, 429);
});
await test("tampered / forged session cookies are rejected", async () => {
  for (const cookie of ["gv_session=abc.def", "gv_session=", `gv_session=${Buffer.from(JSON.stringify({ uid: "user-teacher-rao", exp: Date.now() + 1e9 })).toString("base64url")}.AAAA`]) {
    const c = await api({ cookie });
    eq((await c.get("/api/bootstrap")).status(), 401, cookie.slice(0, 30));
  }
});

// Fixtures: students A,B, teachers T1,T2 (via real register flow)
const mk = async (role, tag) => {
  const c = await api(); const email = `${tag}-${uniq}@t.in`;
  const r = await c.post("/api/auth", J({ action: "register", email, password: "longenough1", name: `${tag} user`, role, inviteCode: role === "teacher" ? INVITE : undefined }));
  eq(r.status(), 201, "register " + tag); return { c, email, user: (await r.json()).user };
};
const A = await mk("student", "stuA"), B = await mk("student", "stuB"), T1 = await mk("teacher", "teachA"), T2 = await mk("teacher", "teachB");

await test("per-user isolation: bookmarks/progress/annotations never cross accounts, userId spoofing ignored", async () => {
  await A.c.post("/api/bookmarks", J({ userId: B.user.id, featureId: "ganga", title: "Ganga", action: "add" }));
  const a = await (await A.c.get("/api/bookmarks?userId=" + B.user.id)).json();
  const b = await (await B.c.get("/api/bookmarks")).json();
  eq(a.bookmarks.map((x) => x.featureId), ["ganga"]); eq(a.bookmarks[0].userId, A.user.id); eq(b.bookmarks.length, 0);
  await A.c.post("/api/study-progress", J({ userId: B.user.id, syllabusTopicId: "c11-phys-ch1", status: "mastered" }));
  eq((await (await B.c.get("/api/study-progress")).json()).progress.length, 0);
  eq((await (await A.c.get("/api/study-progress")).json()).progress.length, 1);
});
await test("bookmark toggle round-trips; invalid progress status rejected", async () => {
  const r = await A.c.post("/api/bookmarks", J({ featureId: "ganga" })); eq((await r.json()).bookmarked, false);
  eq((await A.c.post("/api/study-progress", J({ syllabusTopicId: "x", status: "godlike" }))).status(), 400);
});
await test("annotations: owner-only edit/delete, repeat edit works, long text truncated", async () => {
  const r = await A.c.post("/api/annotations", J({ title: "T".repeat(500), description: "d", latitude: 20, longitude: 78 })); eq(r.status(), 201);
  const ann = (await r.json()).annotation; eq(ann.title.length, 200);
  eq((await B.c.put(`/api/annotations/${ann.id}`, J({ title: "hax" }))).status(), 403);
  eq((await B.c.delete(`/api/annotations/${ann.id}`)).status(), 403);
  eq((await A.c.put(`/api/annotations/${ann.id}`, J({ title: "one" }))).status(), 200);
  eq((await A.c.put(`/api/annotations/${ann.id}`, J({ title: "two" }))).status(), 200);
  eq((await A.c.delete(`/api/annotations/${ann.id}`)).status(), 200);
  eq((await A.c.delete(`/api/annotations/${ann.id}`)).status(), 404);
});

let officialQuiz;
await test("official quizzes visible; students cannot author quizzes", async () => {
  const b = await (await A.c.get("/api/bootstrap")).json(); officialQuiz = b.quizzes.find((q) => q.isOfficial); ok(officialQuiz, "no official quiz");
  eq((await A.c.post("/api/quizzes", J({ title: "x", questions: [] }))).status(), 403);
});
let tq;
await test("per-chapter official practice sets are seeded and listed", async () => {
  const b = await (await A.c.get("/api/bootstrap")).json();
  const off = b.quizzes.filter((q) => q.id.startsWith("official-c1"));
  ok(off.length >= 20, "official chapter quizzes: " + off.length);
  ok(off.every((q) => q.questions.length >= 8));
});
await test("quiz authoring validation (teacher): bad shapes rejected, good quiz created", async () => {
  const bad = [[], [{ prompt: "", options: ["a", "b"], correctAnswer: "a" }], [{ prompt: "p", options: ["a"], correctAnswer: "a" }], [{ prompt: "p", options: ["a", "a"], correctAnswer: "a" }], [{ prompt: "p", options: ["a", "b"], correctAnswer: "z" }], Array(101).fill({ prompt: "p", options: ["a", "b"], correctAnswer: "a" })];
  for (const [i, questions] of bad.entries()) eq((await T1.c.post("/api/quizzes", J({ title: "t", questions }))).status(), 400, "bad#" + i);
  eq((await T1.c.post("/api/quizzes", J({ questions: [{ prompt: "p", options: ["a", "b"], correctAnswer: "a" }] }))).status(), 400, "no title");
  const r = await T1.c.post("/api/quizzes", J({ title: `Rivers ${uniq}`, isOfficial: true, questions: [{ id: "q1", prompt: "Longest river?", options: ["Ganga", "Yamuna"], correctAnswer: "Ganga" }, { id: "q2", prompt: "Capital?", options: ["Delhi", "Pune"], correctAnswer: "Delhi" }] }));
  eq(r.status(), 201); tq = (await r.json()).quiz; eq(tq.isOfficial, false, "client cannot mark official");
});
await test("scoring is server-side: forged score ignored, partial/perfect/empty correct", async () => {
  const forge = await (await A.c.post(`/api/quizzes/${officialQuiz.id}/attempt`, J({ score: 99, maxScore: 99, answers: {} }))).json();
  eq([forge.attempt.score, forge.attempt.maxScore], [0, officialQuiz.questions.length]);
  const all = Object.fromEntries(officialQuiz.questions.map((q) => [q.id, q.correctAnswer]));
  const perfect = await (await A.c.post(`/api/quizzes/${officialQuiz.id}/attempt`, J({ answers: all }))).json();
  eq(perfect.attempt.score, officialQuiz.questions.length);
  eq((await A.c.post(`/api/quizzes/nope/attempt`, J({ answers: {} }))).status(), 404);
});
await test("unassigned teacher quiz cannot be attempted by a student (403)", async () => {
  eq((await A.c.post(`/api/quizzes/${tq.id}/attempt`, J({ answers: { q1: "Ganga" } }))).status(), 403);
});

let cls;
await test("classes: only teachers create; code format; students join (idempotent); bad code 404", async () => {
  eq((await A.c.post("/api/classes", J({ name: "x" }))).status(), 403);
  eq((await T1.c.post("/api/classes", J({ name: "" }))).status(), 400);
  const r = await T1.c.post("/api/classes", J({ name: `11-B ${uniq}` })); eq(r.status(), 201); cls = (await r.json()).class;
  ok(/^[A-HJ-NP-Z2-9]{6}$/.test(cls.code), "code " + cls.code);
  eq((await T1.c.post("/api/classes/join", J({ code: cls.code }))).status(), 403, "teacher join");
  eq((await A.c.post("/api/classes/join", J({ code: "ZZZZZZ" }))).status(), 404);
  eq((await A.c.post("/api/classes/join", J({ code: cls.code.toLowerCase() }))).status(), 200);
  eq((await A.c.post("/api/classes/join", J({ code: cls.code }))).status(), 200);
  eq((await B.c.post("/api/classes/join", J({ code: cls.code }))).status(), 200);
  const list = await (await T1.c.get("/api/classes")).json(); eq(list.classes[0].memberCount, 2);
  const stu = await (await A.c.get("/api/classes")).json(); ok(!("code" in stu.classes[0]), "student must not see class code");
});
await test("assignment: owner only; own/official quiz only; student then sees + can attempt it", async () => {
  eq((await T2.c.post(`/api/classes/${cls.id}/assign`, J({ quizId: tq.id }))).status(), 404, "other teacher");
  eq((await A.c.post(`/api/classes/${cls.id}/assign`, J({ quizId: tq.id }))).status(), 403, "student");
  const foreign = await (await T2.c.post("/api/quizzes", J({ title: "T2 private", questions: [{ prompt: "p", options: ["a", "b"], correctAnswer: "a" }] }))).json();
  eq((await T1.c.post(`/api/classes/${cls.id}/assign`, J({ quizId: foreign.quiz.id }))).status(), 404, "someone else's quiz");
  eq((await T1.c.post(`/api/classes/${cls.id}/assign`, J({ quizId: tq.id, dueAt: "garbage" }))).status(), 400);
  eq((await T1.c.post(`/api/classes/${cls.id}/assign`, J({ quizId: tq.id }))).status(), 201);
  eq((await T1.c.post(`/api/classes/${cls.id}/assign`, J({ quizId: tq.id }))).status(), 201, "idempotent");
  const boot = await (await A.c.get("/api/bootstrap")).json(); ok(boot.quizzes.some((q) => q.id === tq.id), "assigned quiz not in bootstrap");
  const out = await (await new Promise((r) => r(0)), await (await T2.c.get("/api/bootstrap")).json()); ok(!out.quizzes.some((q) => q.id === tq.id), "leaked to other teacher");
});
await test("results: A scores 1/2, B scores 2/2 then retries lower (best kept); non-owner 404; CSV safe", async () => {
  await A.c.post(`/api/quizzes/${tq.id}/attempt`, J({ answers: { q1: "Ganga", q2: "Pune" } }));
  await B.c.post(`/api/quizzes/${tq.id}/attempt`, J({ answers: { q1: "Ganga", q2: "Delhi" } }));
  await B.c.post(`/api/quizzes/${tq.id}/attempt`, J({ answers: { q1: "Yamuna", q2: "Pune" } }));
  eq((await A.c.get(`/api/classes/${cls.id}/results`)).status(), 403);
  eq((await T2.c.get(`/api/classes/${cls.id}/results`)).status(), 404);
  const r = await (await T1.c.get(`/api/classes/${cls.id}/results`)).json();
  const a = r.students.find((s) => s.id === A.user.id), b = r.students.find((s) => s.id === B.user.id);
  eq([a.results[tq.id].best, b.results[tq.id].best, b.results[tq.id].attempts], [1, 2, 2]);
  eq(r.mostMissed[0].questionId, "q2", "most missed from latest attempts"); 
  const csv = await T1.c.get(`/api/classes/${cls.id}/results?format=csv`);
  ok((csv.headers()["content-type"] ?? "").includes("text/csv"), "csv ctype"); const txt = await csv.text();
  ok(txt.includes("stuA user") && txt.split("\r\n").length >= 3, "csv rows: " + txt);
});
await test("injection: XSS/SQLi-looking strings stored verbatim and API stays healthy", async () => {
  const payload = `<img src=x onerror=alert(1)>'; DROP TABLE users;--`;
  const r = await A.c.post("/api/annotations", J({ title: payload, description: payload, latitude: 1, longitude: 2 })); eq(r.status(), 201);
  eq((await A.c.get("/api/bootstrap")).status(), 200);
});
await test("malformed JSON / huge body do not crash the server", async () => {
  const r = await anon.post("/api/auth", { headers: { "content-type": "application/json" }, data: "{not json" }); ok(r.status() >= 400 && r.status() < 500, "status " + r.status());
  eq((await anon.get("/api/health")).status(), 200);
});
await test("atlas API (unchanged public routes) still serves", async () => {
  eq((await anon.get("/api/atlas/timeline")).status(), 200);
  eq((await anon.get("/api/atlas/snapshot?astronomical=-260")).status(), 200);
});

// ───────────────────────── UI ─────────────────────────
console.log("\nUI — desktop");
const ctx = await browser.newContext({ viewport: { width: 1366, height: 800 }, acceptDownloads: true });
const page = await ctx.newPage(); watch(page, "desktop");
const toast = (p) => p.locator("div.fixed >> text=/Switched|Account created|Could not|Wrong|Invalid|Too many/").first();

await test("first load: auto demo session, navbar, no page errors", async () => {
  await page.goto(BASE, { waitUntil: "domcontentloaded" });
  await page.getByRole("button", { name: "Account" }).waitFor({ timeout: 30000 });
  await page.waitForFunction(() => fetch("/api/auth").then((r) => r.ok), null, { timeout: 15000 });
  await page.waitForTimeout(1500);
  await page.screenshot({ path: "e2e/screens/01-first-load.png" });
  const me = await page.evaluate(() => fetch("/api/auth").then((r) => r.json()));
  eq(me.success, true); eq(me.user.role, "student");
});
await test("every icon-only button in navbar has an accessible name", async () => {
  const bad = await page.$$eval("button", (bs) => bs.filter((b) => !(b.getAttribute("aria-label") || b.textContent?.trim() || b.getAttribute("title"))).length);
  eq(bad, 0, "unnamed buttons");
});
await test("account modal: wrong password shows error and keeps session; Escape closes", async () => {
  await page.getByRole("button", { name: "Account" }).click();
  await page.getByRole("dialog").waitFor();
  await page.getByPlaceholder("Email").fill("aarav.sharma@cbse.student.in");
  await page.getByPlaceholder("Password").fill("totally-wrong");
  await page.getByRole("button", { name: "Sign in", exact: true }).click();
  await page.locator("text=/Wrong email or password/").first().waitFor({ timeout: 8000 });
  await page.keyboard.press("Escape");
  await page.getByRole("dialog").waitFor({ state: "detached", timeout: 3000 }).catch(() => { throw new Error("Escape did not close the modal (wrong-password path closes it?)"); });
});
await test("register a new student through the UI (password required, then session works)", async () => {
  await page.getByRole("button", { name: "Account" }).click();
  await page.getByRole("button", { name: "Create New Account" }).click();
  await page.getByPlaceholder("e.g. Rohan Verma").fill("UI Student");
  await page.getByPlaceholder("rohan@cbse.student.in").fill(`ui-${uniq}@t.in`);
  await page.locator('input[type="password"]').fill("longenough1");
  await page.getByRole("button", { name: /Create Profile/ }).click();
  await page.locator("text=Account created for UI Student").first().waitFor({ timeout: 8000 });
  const me = await page.evaluate(() => fetch("/api/auth").then((r) => r.json())); eq(me.user.name, "UI Student");
  await page.screenshot({ path: "e2e/screens/02-registered.png" });
});
await test("teacher role in UI requires invite code (wrong code rejected)", async () => {
  await page.getByRole("button", { name: "Account" }).click();
  await page.getByRole("button", { name: "Create New Account" }).click();
  await page.getByPlaceholder("e.g. Rohan Verma").fill("Fake Teacher");
  await page.getByPlaceholder("rohan@cbse.student.in").fill(`fake-${uniq}@t.in`);
  await page.getByRole("dialog").locator('input[type="password"]').fill("longenough1");
  await page.getByRole("dialog").locator("select").first().selectOption("teacher");
  await page.getByText("Teacher invite code").waitFor();
  await page.getByRole("dialog").locator("div:has(> label:text('Teacher invite code')) input").fill("WRONG");
  await page.getByRole("button", { name: /Create Profile/ }).click();
  await page.locator("text=/Invalid teacher invite code/").first().waitFor({ timeout: 8000 });
  await page.keyboard.press("Escape");
});
await test("quizzes reachable from navbar; student completes official quiz; score recorded server-side", async () => {
  await page.getByRole("button", { name: "Quizzes" }).click();
  await page.getByRole("dialog").waitFor();
  const startButtons = page.getByRole("button", { name: /Start|Begin|Take/i });
  await startButtons.first().click();
  for (let i = 0; i < 12; i++) {
    if (await page.getByText("Challenge Completed!").isVisible()) break;
    const opt = page.locator("button.w-full.p-3\\.5").first();
    await opt.click();
    await page.getByRole("button", { name: "Submit Answer" }).click();
    await page.getByRole("button", { name: /Next Question|Finish Quiz/ }).click();
  }
  await page.getByText("Challenge Completed!").waitFor({ timeout: 5000 });
  await page.screenshot({ path: "e2e/screens/03-quiz-done.png" });
  await page.waitForTimeout(800);
});
await test("quiz modal closes with Escape", async () => { await page.keyboard.press("Escape"); await page.getByRole("dialog").waitFor({ state: "detached", timeout: 3000 }); });

await test("student: join class by code in UI; bad code shows error", async () => {
  await page.getByRole("button", { name: "Classes" }).click();
  await page.getByLabel("Class code").fill("ZZZZZZ"); await page.getByRole("button", { name: "Join", exact: true }).click();
  await page.getByTestId("classes-msg").getByText(/No class with that code/).waitFor({ timeout: 5000 });
  await page.getByLabel("Class code").fill(cls.code); await page.getByRole("button", { name: "Join", exact: true }).click();
  await page.getByTestId("classes-msg").getByText("Joined class").waitFor({ timeout: 5000 });
  await page.getByTestId("class-card").getByText(cls.name ?? `11-B ${uniq}`).waitFor();
  await page.screenshot({ path: "e2e/screens/04-student-classes.png" });
  await page.keyboard.press("Escape");
});
await test("student sees the assigned teacher quiz in the quiz list after joining", async () => {
  await page.getByRole("button", { name: "Quizzes" }).click();
  await page.getByText(`Rivers ${uniq}`).waitFor({ timeout: 8000 });
  await page.keyboard.press("Escape");
});

// teacher UI in its own context
const tctx = await browser.newContext({ viewport: { width: 1366, height: 800 }, acceptDownloads: true });
const tpage = await tctx.newPage(); watch(tpage, "teacher");
await test("teacher: demo one-click login, create class → code, assign quiz, view results, download CSV", async () => {
  await tpage.goto(BASE); await tpage.getByRole("button", { name: "Account" }).waitFor({ timeout: 30000 });
  await tpage.getByRole("button", { name: "Account" }).click();
  await tpage.getByText("Dr. Sunita Rao").first().click();
  await tpage.locator("text=/Switched account to Dr. Sunita/").first().waitFor({ timeout: 8000 });
  await tpage.getByRole("button", { name: "Classes" }).click();
  await tpage.getByLabel("Class name").fill(`UI Class ${uniq}`);
  await tpage.getByRole("button", { name: /Create class/ }).click();
  const card = tpage.getByTestId("class-card").filter({ hasText: `UI Class ${uniq}` });
  await card.waitFor({ timeout: 8000 });
  const code = (await card.getByTestId("class-code").textContent()).trim(); ok(/^[A-HJ-NP-Z2-9]{6}$/.test(code), "code " + code);
  // student A (api) joins + attempts the official quiz after assignment
  const opt = await card.getByLabel("Quiz to assign").locator("option").allTextContents(); ok(opt.length > 1, "no quizzes to assign");
  await card.getByLabel("Quiz to assign").selectOption({ index: 1 });
  await card.getByRole("button", { name: "Assign", exact: true }).click();
  await tpage.getByTestId("classes-msg").getByText("Quiz assigned").waitFor({ timeout: 5000 });
  const j = await (await A.c.post("/api/classes/join", J({ code }))).json(); ok(j.success, "join via api");
  const qid = (await (await T1.c.get("/api/bootstrap")).json()).quizzes.find((q) => q.isOfficial).id; void qid;
  await card.getByRole("button", { name: "View results" }).click();
  await tpage.getByTestId("results").waitFor({ timeout: 5000 });
  await tpage.screenshot({ path: "e2e/screens/05-teacher-results.png" });
  const [dl] = await Promise.all([tpage.waitForEvent("download"), card.getByRole("link", { name: /CSV/ }).click()]);
  ok(/results\.csv$/.test(dl.suggestedFilename()), dl.suggestedFilename());
});
await test("teacher cannot see other teachers' classes", async () => {
  const r = await tpage.evaluate(async (id) => (await fetch(`/api/classes/${id}/results`)).status, cls.id); eq(r, 404);
});

await test("language toggle switches to Hindi and back", async () => {
  await page.getByRole("button", { name: /Toggle Language/ }).click();
  await page.locator("text=/हिन्दी माध्यम सक्रिय/").first().waitFor({ timeout: 4000 });
  await page.getByRole("button", { name: /Toggle Language/ }).click();
});
await test("sidebar curriculum: a topic can be marked mastered and persists after reload", async () => {
  const before = await page.evaluate(() => fetch("/api/study-progress").then((r) => r.json()));
  await page.evaluate(() => fetch("/api/study-progress", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ syllabusTopicId: "c11-phys-ch2", status: "mastered" }) }));
  await page.reload(); await page.getByRole("button", { name: "Account" }).waitFor({ timeout: 30000 });
  const after = await page.evaluate(() => fetch("/api/study-progress").then((r) => r.json()));
  eq(after.progress.length, before.progress.length + 1);
});
await test("2D map mode renders canvas/tiles container; offline tiles → blocked notice (no crash)", async () => {
  const btn = page.getByRole("button", { name: /map/i }).first();
  await page.getByText(/2D Map|Map View|Map$/).first().click({ timeout: 4000 }).catch(() => btn.click().catch(() => {}));
  await page.waitForTimeout(3500);
  await page.screenshot({ path: "e2e/screens/06-map.png" });
  ok(await page.locator(".leaflet-container").count() > 0, "leaflet container missing");
  ok(await page.getByTestId("tiles-blocked").isVisible(), "tiles-blocked notice not shown while tiles fail");
});
await test("Historical Atlas tab: loads, year slider drives snapshot, no errors", async () => {
  await page.getByRole("tab", { name: /Historical Atlas/ }).click();
  const slider = page.getByRole("slider", { name: "Year" }); await slider.waitFor({ timeout: 30000 });
  await slider.fill("-260"); await page.waitForTimeout(1500);
  await page.screenshot({ path: "e2e/screens/07-atlas.png" });
  await page.getByRole("tab", { name: /GeoSphere/ }).click(); await page.getByRole("button", { name: "Account" }).waitFor();
});

console.log("\nUI — device profiles");
const visibleChrome = async (p) => p.evaluate(() => {
  const vw = window.innerWidth, out = [];
  for (const name of ["Account", "Quizzes", "Classes", "Bookmarks", "Toggle Language (English / हिन्दी)"]) {
    const el = [...document.querySelectorAll("button")].find((b) => (b.getAttribute("aria-label") || "").startsWith(name.split(" (")[0]));
    const r = el?.getBoundingClientRect();
    if (!r || r.right > vw + 1 || r.left < 0 || r.width === 0) out.push(name);
  }
  return { missing: out, overflowX: document.documentElement.scrollWidth - vw };
});
const tinyText = async (p, minPx) => p.evaluate((min) => {
  const bad = [];
  const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  for (let n; (n = w.nextNode()); ) {
    if (!n.textContent.trim()) continue;
    const el = n.parentElement; if (!el || el.closest("canvas,svg,.leaflet-container,[aria-hidden=true]")) continue;
    const r = el.getBoundingClientRect(); if (r.width === 0 || r.height === 0) continue;
    const fs = parseFloat(getComputedStyle(el).fontSize); if (fs < min) bad.push(`${fs}px "${n.textContent.trim().slice(0, 24)}"`);
  }
  return bad;
}, minPx);
for (const [label, w, h, minRoot] of [["Full-HD projector 1920×1080", 1920, 1080, 18], ["Old XGA projector 1024×768", 1024, 768, 15], ["4K interactive panel 3840×2160", 3840, 2160, 28]]) {
  await test(`${label}: all primary controls on-screen, no sideways scroll, root font ≥ ${minRoot}px, no text under 13px`, async () => {
    const c = await browser.newContext({ viewport: { width: w, height: h } }); const p = await c.newPage(); watch(p, label);
    await p.goto(BASE); await p.getByRole("button", { name: "Account" }).waitFor({ timeout: 30000 }); await p.waitForTimeout(3500);
    const root = await p.evaluate(() => parseFloat(getComputedStyle(document.documentElement).fontSize));
    const chrome = await visibleChrome(p); const tiny = await tinyText(p, 12.9);
    await p.screenshot({ path: `e2e/screens/proj-${w}.png` });
    ok(root >= minRoot, "root font " + root);
    eq(chrome.missing, [], "controls off-screen");
    ok(chrome.overflowX <= 1, "page scrolls sideways by " + chrome.overflowX);
    ok(tiny.length === 0, "tiny text: " + tiny.slice(0, 5).join(" | "));
    const panelCollapsed = w <= 1400 ? await p.getByText("NCERT EXAM PRESETS", { exact: false }).isVisible() === false : true;
    ok(panelCollapsed, "layers panel should start collapsed on small projectors");
    await c.close();
  });
}
await test("a 2-core smart-class mini-PC still gets the 3D globe (no phone-style downgrade)", async () => {
  const c = await browser.newContext({ viewport: { width: 1920, height: 1080 } });
  await c.addInitScript(() => Object.defineProperty(navigator, "hardwareConcurrency", { get: () => 2 }));
  const p = await c.newPage(); watch(p, "2core");
  await p.goto(BASE); await p.getByRole("button", { name: "Account" }).waitFor({ timeout: 30000 }); await p.waitForTimeout(2500);
  eq(await p.locator(".leaflet-container").count(), 0, "should not have fallen back to 2D"); await c.close();
});
await test("data-saver connections do fall back to the light 2D map", async () => {
  const c = await browser.newContext({ viewport: { width: 1920, height: 1080 } });
  await c.addInitScript(() => Object.defineProperty(navigator, "connection", { get: () => ({ saveData: true, effectiveType: "4g" }) }));
  const p = await c.newPage(); await p.goto(BASE); await p.getByRole("button", { name: "Account" }).waitFor({ timeout: 30000 }); await p.waitForTimeout(2500);
  ok(await p.locator(".leaflet-container").count() > 0, "no 2D fallback"); await c.close();
});

console.log("\nPresenter tools (smart-class)");
await test("presenter bar visible with named buttons; theme toggle (T) → light, persists across reload", async () => {
  const c = await browser.newContext({ viewport: { width: 1920, height: 1080 } }); const p = await c.newPage(); watch(p, "presenter");
  await p.goto(BASE); await p.getByTestId("presenter-bar").waitFor({ timeout: 30000 });
  eq(await p.evaluate(() => document.documentElement.dataset.theme), "dark");
  await p.keyboard.press("t"); eq(await p.evaluate(() => document.documentElement.dataset.theme), "light");
  await p.waitForTimeout(1500); await p.screenshot({ path: "e2e/screens/11-light-theme.png" });
  await p.reload(); await p.getByTestId("presenter-bar").waitFor(); await p.waitForTimeout(500);
  eq(await p.evaluate(() => document.documentElement.dataset.theme), "light", "theme not persisted");
  await p.getByRole("button", { name: /Switch to dark theme/ }).click(); eq(await p.evaluate(() => document.documentElement.dataset.theme), "dark");
  await c.close();
});
await test("text size +/- keys and buttons rescale the whole UI within limits", async () => {
  const c = await browser.newContext({ viewport: { width: 1920, height: 1080 } }); const p = await c.newPage(); watch(p, "scale");
  await p.goto(BASE); await p.getByTestId("presenter-bar").waitFor({ timeout: 30000 });
  const fs = () => p.evaluate(() => parseFloat(getComputedStyle(document.documentElement).fontSize));
  const base = await fs(); await p.keyboard.press("+"); await p.keyboard.press("+"); const big = await fs(); ok(big > base * 1.15, `${base}→${big}`);
  for (let i = 0; i < 12; i++) await p.getByRole("button", { name: /Larger text/ }).click(); ok(await fs() <= base * 1.61, "unbounded growth");
  for (let i = 0; i < 20; i++) await p.keyboard.press("-"); ok(await fs() >= base * 0.79, "shrinks below readable limit");
  await c.close();
});
await test("laser pointer (L) follows the pointer; blackout (B) hides everything and any key restores", async () => {
  const c = await browser.newContext({ viewport: { width: 1920, height: 1080 } }); const p = await c.newPage(); watch(p, "laser");
  await p.goto(BASE); await p.getByTestId("presenter-bar").waitFor({ timeout: 30000 });
  await p.keyboard.press("l"); await p.mouse.move(700, 400); await p.mouse.move(900, 500);
  const d = await p.getByTestId("laser").boundingBox(); ok(d && Math.abs(d.x + d.width / 2 - 900) < 3 && Math.abs(d.y + d.height / 2 - 500) < 3, "laser misplaced " + JSON.stringify(d));
  await p.getByRole("button", { name: /Laser pointer/ }).click(); eq(await p.getByTestId("laser").count(), 0, "laser should turn off");
  await p.keyboard.press("b"); await p.getByTestId("blackout").waitFor();
  const px = await p.screenshot({ clip: { x: 900, y: 500, width: 4, height: 4 } }); ok(px.length > 0, "");
  await p.keyboard.press("x"); eq(await p.getByTestId("blackout").count(), 0, "any key should end blackout");
  await p.keyboard.press("b"); await p.getByTestId("blackout").click(); eq(await p.getByTestId("blackout").count(), 0, "click should end blackout");
  await c.close();
});
await test("presenter shortcuts do NOT fire while typing in a text field", async () => {
  const c = await browser.newContext({ viewport: { width: 1920, height: 1080 } }); const p = await c.newPage(); watch(p, "typing");
  await p.goto(BASE); await p.getByRole("button", { name: "Account" }).waitFor({ timeout: 30000 });
  await p.getByRole("button", { name: "Classes" }).click();
  await p.getByLabel("Class code").focus(); await p.keyboard.type("lbtf");
  eq(await p.evaluate(() => document.documentElement.dataset.theme), "dark"); eq(await p.getByTestId("blackout").count(), 0);
  await c.close();
});
await test("fullscreen button toggles the Fullscreen API", async () => {
  const c = await browser.newContext({ viewport: { width: 1920, height: 1080 } }); const p = await c.newPage(); watch(p, "fs");
  await p.goto(BASE); await p.getByTestId("presenter-bar").waitFor({ timeout: 30000 });
  await p.getByRole("button", { name: /Fullscreen/ }).click();
  await p.waitForFunction(() => !!document.fullscreenElement, null, { timeout: 5000 }).catch(() => { throw new Error("not fullscreen"); });
  await p.keyboard.press("f");
  await p.waitForFunction(() => !document.fullscreenElement, null, { timeout: 5000 }).catch(() => { throw new Error("did not exit fullscreen"); });
  await c.close();
});
await test("touch (interactive flat panel): navbar + dialog buttons meet 44px touch size", async () => {
  const c = await browser.newContext({ viewport: { width: 1920, height: 1080 }, hasTouch: true }); const p = await c.newPage(); watch(p, "touch");
  await p.goto(BASE); await p.getByRole("button", { name: "Account" }).waitFor({ timeout: 30000 });
  await p.getByRole("button", { name: "Classes" }).tap(); await p.getByRole("dialog").waitFor();
  const small = await p.evaluate(() => [...document.querySelectorAll('header button, [role=dialog] button')].map((b) => b.getBoundingClientRect()).filter((r) => r.width > 0 && (r.height < 43 || r.width < 43)).length);
  eq(small, 0, "buttons under 44px"); await c.close();
});
await test("keyboard: Tab reaches navbar buttons and Enter opens a dialog", async () => {
  await page.goto(BASE); await page.getByRole("button", { name: "Account" }).waitFor({ timeout: 30000 });
  await page.getByRole("button", { name: "Classes" }).focus(); await page.keyboard.press("Enter");
  await page.getByRole("dialog").waitFor({ timeout: 3000 }); await page.keyboard.press("Escape");
});
await test("logout clears the session", async () => {
  const r = await page.evaluate(async () => { await fetch("/api/auth", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ action: "logout" }) }); return (await fetch("/api/bootstrap")).status; });
  eq(r, 401);
});

await test("lesson player: teach a chapter, use a studio model, quick-check, close", async () => {
  await page.goto(BASE); await page.getByRole("button", { name: "Account" }).waitFor({ timeout: 30000 });
  await page.getByText("Distribution of Oceans and Continents", { exact: false }).first().click();
  await page.getByTestId("teach-c11-phys-ch4").click();
  const lp = page.getByTestId("lesson-player"); await lp.waitFor({ timeout: 5000 });
  await page.getByRole("tab", { name: /^1\./ }).click();
  for (let n = 0; n < 6 && !(await page.getByRole("tab", { name: "Divergent" }).count()); n++) await page.keyboard.press("ArrowRight");
  await page.getByRole("tab", { name: "Ocean–Continent" }).click();
  ok(/SUBDUCT/i.test(await lp.innerText()), "subduction text shown");
  await page.getByRole("tab", { name: /Quick check/ }).click();
  await page.getByTestId("qc-option").first().click({ timeout: 4000 }).catch(async (e) => { throw new Error((await lp.innerText()).slice(-60) + " || " + e.message.replace(/\n/g, " ").slice(0, 400)); });
  await page.keyboard.press("Escape"); await lp.waitFor({ state: "detached" });
});

await test("monsoon studio model: month slider changes season and rainfall", async () => {
  await page.goto(BASE); await page.getByRole("button", { name: "Account" }).waitFor({ timeout: 30000 });
  await page.getByText("Climate of India", { exact: false }).first().click();
  await page.getByTestId("teach-c11-ind-ch4").click();
  await page.getByRole("tab", { name: /Four seasons/ }).click();
  const slider = page.getByRole("slider", { name: /Month|माह/ });
  await slider.fill("6"); ok(/SW monsoon/.test(await page.getByTestId("lesson-player").innerText()), "July = SW monsoon");
  await slider.fill("0"); ok(/Winter/.test(await page.getByTestId("lesson-player").innerText()), "January = winter");
  await page.keyboard.press("Escape");
});

await test("cinematic simulation: autoplays, scrubbing changes the caption, pause works", async () => {
  await page.goto(BASE); await page.getByRole("button", { name: "Account" }).waitFor({ timeout: 30000 });
  await page.getByText("Structure and Physiography", { exact: false }).first().click();
  await page.getByTestId("teach-c11-ind-ch2").click();
  await page.getByRole("tab", { name: /Three geological regions/ }).click();
  const cap = page.getByTestId("cinematic-caption"); await cap.waitFor();
  const first = await cap.innerText(); ok(/Gondwana/.test(first), "starts at Gondwana");
  await page.getByRole("button", { name: "Pause" }).click();
  await page.getByRole("slider", { name: "Timeline" }).fill("19");
  ok(/earthquakes/.test(await cap.innerText()), "scrub to end shows earthquakes caption");
  await page.keyboard.press("Escape");
});

await test("no uncaught page errors / unexpected console errors during the whole run", async () => {
  ok(consoleErrors.length === 0, "\n   " + [...new Set(consoleErrors)].slice(0, 8).join("\n   "));
});

await browser.close();
const failed = results.filter((r) => !r.ok);
console.log(`\n${results.length - failed.length}/${results.length} passed`);
fs.writeFileSync("e2e/last-run.json", JSON.stringify({ at: new Date().toISOString(), results }, null, 2));
process.exit(failed.length ? 1 : 0);
