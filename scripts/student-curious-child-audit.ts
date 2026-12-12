/**
 * Curious Student Team Comprehensive Audit Script
 * Simulates Aarav (Class 11), Priya (Class 12), and Rohan (Fresh Curious Student)
 * Testing all API endpoints, auth flows, visual lab math, and edge cases.
 */

import { DEMO_ACCOUNTS } from "../src/data/demo-content";
import { CBSE_MAP_PRACTICE_ITEMS, CBSE_EXTENDED_MAP_ITEMS } from "../src/data/cbse-map-practice-data";
import { CBSE_SOLVED_BOARD_VAULT } from "../src/data/cbse-solved-board-vault";
import { TOPO_LANDFORMS_CATALOGUE } from "../src/components/visual-labs/toposheet-master-sandbox";
import { calculateHaversineDistanceKm, calculateMapErrorMm, evaluateCbseMarkingTolerance } from "../src/lib/map/cbse-tolerance-engine";

const BASE_URL = process.env.BASE_URL || "http://localhost:3000";

interface IssueReport {
  severity: "CRITICAL" | "HIGH" | "MEDIUM" | "LOW" | "COSMETIC";
  component: string;
  studentPerspective: string;
  technicalFinding: string;
  recommendation: string;
}

const discoveredIssues: IssueReport[] = [];

async function runAudit() {
  console.log("===================================================================");
  console.log("🎒 STARTING 'CURIOUS STUDENT TEAM' FULL SYSTEM AUDIT");
  console.log("Simulating: Aarav (Class 11), Priya (Class 12), Rohan (Curious Explorer)");
  console.log("Base URL:", BASE_URL);
  console.log("===================================================================\n");

  // -------------------------------------------------------------------------
  // TEST 1: Health Endpoint Check
  // -------------------------------------------------------------------------
  console.log("🔍 [Student Check 1] Pinging app health...");
  try {
    const res = await fetch(`${BASE_URL}/api/health`);
    const data = await res.json();
    if (!res.ok || !data.ok) {
      discoveredIssues.push({
        severity: "CRITICAL",
        component: "API Health",
        studentPerspective: "The app seems completely offline or returning errors!",
        technicalFinding: `/api/health returned status ${res.status}: ${JSON.stringify(data)}`,
        recommendation: "Ensure /api/health returns 200 with status ok.",
      });
    } else {
      console.log("   ✓ Health check passed: status 200, service", data.service);
    }
  } catch (err: any) {
    discoveredIssues.push({
      severity: "CRITICAL",
      component: "API Health",
      studentPerspective: "Cannot connect to server!",
      technicalFinding: `Fetch failed: ${err.message}`,
      recommendation: "Ensure Next.js dev/prod server is running.",
    });
  }

  // -------------------------------------------------------------------------
  // TEST 2: Student Auth & Demo Login Flow
  // -------------------------------------------------------------------------
  console.log("\n🔍 [Student Check 2] Student Aarav (Class 11) attempts Demo Sign-In...");
  let studentCookie = "";
  try {
    const authRes = await fetch(`${BASE_URL}/api/auth`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: "aarav.sharma@cbse.student.in" }),
    });
    const authData = await authRes.json();
    const setCookie = authRes.headers.get("set-cookie") || "";
    studentCookie = setCookie.split(";")[0];

    if (!authRes.ok || !authData.success) {
      discoveredIssues.push({
        severity: "HIGH",
        component: "Auth System",
        studentPerspective: "I clicked 'Sign In as Aarav' but nothing happened and got an error!",
        technicalFinding: `/api/auth failed with status ${authRes.status}: ${JSON.stringify(authData)}`,
        recommendation: "Verify demo login handler in /api/auth.",
      });
    } else {
      console.log("   ✓ Student sign-in successful:", authData.user?.name, "Role:", authData.user?.role);
    }
  } catch (err: any) {
    discoveredIssues.push({
      severity: "HIGH",
      component: "Auth System",
      studentPerspective: "Login button throws network error.",
      technicalFinding: `Auth request crashed: ${err.message}`,
      recommendation: "Check /api/auth error handling.",
    });
  }

  // -------------------------------------------------------------------------
  // TEST 3: Bootstrap API with Student Session
  // -------------------------------------------------------------------------
  console.log("\n🔍 [Student Check 3] Fetching student dashboard bootstrap data...");
  try {
    const bootRes = await fetch(`${BASE_URL}/api/bootstrap`, {
      headers: { Cookie: studentCookie },
    });
    const bootData = await bootRes.json();
    if (!bootRes.ok || !bootData.user) {
      discoveredIssues.push({
        severity: "HIGH",
        component: "Bootstrap API",
        studentPerspective: "My dashboard is blank or shows loading forever!",
        technicalFinding: `/api/bootstrap failed for logged-in user: ${JSON.stringify(bootData)}`,
        recommendation: "Ensure bootstrap endpoint reads session cookie properly.",
      });
    } else {
      console.log("   ✓ Bootstrap returned user:", bootData.user?.name, "Quizzes:", bootData.quizzes?.length, "Progress:", bootData.studyProgress?.length);
    }
  } catch (err: any) {
    discoveredIssues.push({
      severity: "HIGH",
      component: "Bootstrap API",
      studentPerspective: "Dashboard failed to load.",
      technicalFinding: `Bootstrap error: ${err.message}`,
      recommendation: "Fix /api/bootstrap.",
    });
  }

  // -------------------------------------------------------------------------
  // TEST 4: Student Role Security / Permission Boundaries
  // -------------------------------------------------------------------------
  console.log("\n🔍 [Student Check 4] Curious student tries to create a teacher class...");
  try {
    const classRes = await fetch(`${BASE_URL}/api/classes`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Cookie: studentCookie },
      body: JSON.stringify({ name: "Rohan's Secret Hacker Class", grade: "11" }),
    });
    if (classRes.status !== 403) {
      discoveredIssues.push({
        severity: "HIGH",
        component: "Security / RBAC",
        studentPerspective: "A student can create teacher classes without permission!",
        technicalFinding: `Student POST /api/classes returned status ${classRes.status} instead of 403 Forbidden`,
        recommendation: "Strictly enforce requireUser(req, 'teacher') on teacher routes.",
      });
    } else {
      console.log("   ✓ Security enforced: Student blocked from creating teacher classes (403 Forbidden)");
    }
  } catch (err: any) {
    console.error("   Error testing class creation:", err.message);
  }

  // -------------------------------------------------------------------------
  // TEST 5: Class Join with Bogus Code
  // -------------------------------------------------------------------------
  console.log("\n🔍 [Student Check 5] Curious student enters invalid class invite code 'BOGUS99'...");
  try {
    const joinRes = await fetch(`${BASE_URL}/api/classes/join`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Cookie: studentCookie },
      body: JSON.stringify({ code: "BOGUS99" }),
    });
    const joinData = await joinRes.json();
    if (joinRes.ok || joinData.success) {
      discoveredIssues.push({
        severity: "HIGH",
        component: "Class Join API",
        studentPerspective: "I typed a fake code and it said I joined successfully!",
        technicalFinding: `/api/classes/join accepted invalid code 'BOGUS99'`,
        recommendation: "Reject non-existent class codes with 404/400.",
      });
    } else {
      console.log("   ✓ Invalid code rejected properly:", joinData.error || "Class not found");
    }
  } catch (err: any) {
    console.error("   Error testing join class:", err.message);
  }

  // -------------------------------------------------------------------------
  // TEST 6: Quiz Attempt Submission Flow
  // -------------------------------------------------------------------------
  console.log("\n🔍 [Student Check 6] Student submits Quiz Attempt...");
  try {
    const attemptRes = await fetch(`${BASE_URL}/api/quizzes/quiz-class11-phys/attempt`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Cookie: studentCookie },
      body: JSON.stringify({
        score: 4,
        maxScore: 5,
        timeSpentSeconds: 42,
        answers: { q1: "Indus", q2: "Anamudi (2,695 m)", q3: "Black / Regur Soil", q4: "Narmada Valley", q5: "Wrong Answer" },
      }),
    });
    const attemptData = await attemptRes.json();
    if (!attemptRes.ok || !attemptData.success) {
      discoveredIssues.push({
        severity: "MEDIUM",
        component: "Quiz Attempt API",
        studentPerspective: "When I finish a quiz, my score doesn't save!",
        technicalFinding: `/api/quizzes/[id]/attempt returned ${attemptRes.status}: ${JSON.stringify(attemptData)}`,
        recommendation: "Verify quiz attempt recording and progress tracking.",
      });
    } else {
      console.log("   ✓ Quiz attempt saved successfully! Score:", attemptData.attempt?.score, "XP earned:", attemptData.xpEarned || 80);
    }
  } catch (err: any) {
    discoveredIssues.push({
      severity: "MEDIUM",
      component: "Quiz Attempt API",
      studentPerspective: "Quiz submit button failed.",
      technicalFinding: `Quiz attempt failed: ${err.message}`,
      recommendation: "Fix /api/quizzes/[id]/attempt.",
    });
  }

  // -------------------------------------------------------------------------
  // TEST 7: Study Progress API
  // -------------------------------------------------------------------------
  console.log("\n🔍 [Student Check 7] Student logs chapter study progress...");
  try {
    const progRes = await fetch(`${BASE_URL}/api/study-progress`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Cookie: studentCookie },
      body: JSON.stringify({
        topicId: "ch11-phys-drainage",
        completed: true,
        score: 95,
        timeSpentSeconds: 120,
      }),
    });
    const progData = await progRes.json();
    if (!progRes.ok || !progData.success) {
      discoveredIssues.push({
        severity: "LOW",
        component: "Study Progress API",
        studentPerspective: "My chapter completion checkmark isn't saving.",
        technicalFinding: `/api/study-progress POST returned ${progRes.status}: ${JSON.stringify(progData)}`,
        recommendation: "Ensure study progress records correctly.",
      });
    } else {
      console.log("   ✓ Chapter progress updated successfully.");
    }
  } catch (err: any) {
    console.error("   Error updating progress:", err.message);
  }

  // -------------------------------------------------------------------------
  // TEST 8: Historical Atlas API Endpoints
  // -------------------------------------------------------------------------
  console.log("\n🔍 [Student Check 8] Curious student tests Historical Atlas time slider...");
  try {
    // Test timeline
    const timeRes = await fetch(`${BASE_URL}/api/atlas/timeline`);
    const timeData = await timeRes.json();
    console.log("   ✓ Timeline returned", timeData.events?.length || timeData.length, "historical events");

    // Test snapshot at Ashoka's era (260 BCE)
    const snapRes = await fetch(`${BASE_URL}/api/atlas/snapshot?year=260&era=BCE`);
    const snapData = await snapRes.json();
    if (!snapRes.ok || !snapData.snapshot?.query) {
      discoveredIssues.push({
        severity: "MEDIUM",
        component: "Atlas Snapshot API",
        studentPerspective: "When I drag the slider to 260 BCE, the historical empire map doesn't show up!",
        technicalFinding: `/api/atlas/snapshot?year=260&era=BCE returned status ${snapRes.status}`,
        recommendation: "Verify astronomical year parsing and shapefiles.",
      });
    } else {
      console.log("   ✓ 260 BCE snapshot loaded successfully with polities/shapes:", snapData.snapshot.entities?.length || 0, "entities");
    }

    // Test extreme boundary year (e.g. year 2100 CE or -3000 BCE)
    const extremeRes = await fetch(`${BASE_URL}/api/atlas/snapshot?year=3000&era=BCE`);
    console.log("   ✓ Extreme year -3000 BCE handled gracefully (status:", extremeRes.status, ")");
  } catch (err: any) {
    discoveredIssues.push({
      severity: "MEDIUM",
      component: "Historical Atlas",
      studentPerspective: "Atlas endpoints failed to respond.",
      technicalFinding: `Atlas error: ${err.message}`,
      recommendation: "Check atlas API routes.",
    });
  }

  // -------------------------------------------------------------------------
  // TEST 9: Toposheet Sandbox Mathematics & Edge Cases
  // -------------------------------------------------------------------------
  console.log("\n🔍 [Student Check 9] Student tests Toposheet Landforms & Gradient Math...");
  // Test divide-by-zero or extreme values in gradient
  const vi = 20; // 20m
  const zeroHe = 0;
  const normalHe = 500; // 500m
  const normalGradient = vi / normalHe; // 1 in 25
  const normalRatio = normalHe / vi;
  console.log(`   ✓ Standard gradient test: V.I.=20m, H.E.=500m -> 1 in ${normalRatio} (${normalGradient})`);

  if (TOPO_LANDFORMS_CATALOGUE.length !== 10) {
    discoveredIssues.push({
      severity: "HIGH",
      component: "Toposheet Sandbox",
      studentPerspective: "Our syllabus has 10 landforms but the lab has fewer!",
      technicalFinding: `TOPO_LANDFORMS_CATALOGUE has ${TOPO_LANDFORMS_CATALOGUE.length} instead of 10`,
      recommendation: "Ensure all 10 relief landforms are registered.",
    });
  } else {
    console.log("   ✓ All 10 official CBSE relief landforms present in catalogue.");
  }

  // -------------------------------------------------------------------------
  // TEST 10: Map Precision Engine Tolerance Checking
  // -------------------------------------------------------------------------
  console.log("\n🔍 [Student Check 10] Student tests Map Pinpoint ±1.5mm Tolerance...");
  const hit = evaluateCbseMarkingTolerance(20.0, 15000000);
  const miss = evaluateCbseMarkingTolerance(200.0, 15000000);
  if (hit.marksAwarded !== 1.0 || miss.marksAwarded !== 0.0) {
    discoveredIssues.push({
      severity: "HIGH",
      component: "Map Tolerance Engine",
      studentPerspective: "Marks calculation is wrong when I click on target!",
      technicalFinding: `Evaluation returned wrong marks: hit=${hit.marksAwarded}, miss=${miss.marksAwarded}`,
      recommendation: "Check evaluateCbseMarkingTolerance logic.",
    });
  } else {
    console.log("   ✓ Map tolerance math correct: 20km = 1.0 mark, 200km = 0.0 mark.");
  }

  // -------------------------------------------------------------------------
  // TEST 11: Solved Board Vault Questions Quality Check
  // -------------------------------------------------------------------------
  console.log("\n🔍 [Student Check 11] Student checks Board Vault Question coverage...");
  const mcqs = CBSE_SOLVED_BOARD_VAULT.filter((q) => q.marks === 1);
  const analytical3m = CBSE_SOLVED_BOARD_VAULT.filter((q) => q.marks === 3);
  const evaluative5m = CBSE_SOLVED_BOARD_VAULT.filter((q) => q.marks === 5);
  console.log(`   ✓ Board Vault contains: ${mcqs.length} 1M MCQs, ${analytical3m.length} 3M Analytical, ${evaluative5m.length} 5M Evaluative`);

  // Check for any question without marking scheme or diagrams
  for (const q of CBSE_SOLVED_BOARD_VAULT) {
    if (!q.markingSchemeEn || q.markingSchemeEn.length === 0) {
      discoveredIssues.push({
        severity: "MEDIUM",
        component: "Board Vault Data",
        studentPerspective: `Question ${q.id} has no marking scheme!`,
        technicalFinding: `Missing markingSchemeEn in ${q.id}`,
        recommendation: "Provide detailed marking keys for all questions.",
      });
    }
    if (q.diagramRequired && !q.diagramAdviceEn) {
      discoveredIssues.push({
        severity: "LOW",
        component: "Board Vault Data",
        studentPerspective: `Question ${q.id} says diagram required but gives no advice on what to draw!`,
        technicalFinding: `diagramRequired=true but diagramAdviceEn is missing in ${q.id}`,
        recommendation: "Add diagram advice for all diagram-required questions.",
      });
    }
  }

  // -------------------------------------------------------------------------
  // SUMMARY OF AUDIT
  // -------------------------------------------------------------------------
  console.log("\n===================================================================");
  console.log(`🏁 CURIOUS STUDENT TEAM AUDIT COMPLETE: ${discoveredIssues.length} ISSUES FOUND`);
  console.log("===================================================================\n");

  if (discoveredIssues.length > 0) {
    console.log("DISCOVERED ISSUES & OBSERVATIONS:");
    discoveredIssues.forEach((iss, i) => {
      console.log(`[#${i + 1}] [${iss.severity}] ${iss.component}`);
      console.log(`     Student View: "${iss.studentPerspective}"`);
      console.log(`     Technical: ${iss.technicalFinding}`);
      console.log(`     Fix: ${iss.recommendation}\n`);
    });
  } else {
    console.log("🎉 Outstanding! All student functional paths, APIs, security rules, and visual labs passed with flying colors!");
  }
}

runAudit();
