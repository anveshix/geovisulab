import { createRequire } from "node:module"; const { chromium } = createRequire(import.meta.url)("playwright");
const b = await chromium.launch(); const p = await b.newPage({viewport:{width:1600,height:900}});
await p.goto("http://localhost:3111"); await p.getByRole("button",{name:"Account"}).waitFor();
await p.getByText("The Origin and Evolution of the Earth").first().click();
await p.getByTestId("teach-c11-phys-ch2").click();
const shots = [[/Big Bang and expanding/,[2,8,13,17,24]],[/differentiation/,[3,8,13,19]],[/Three atmospheres/,[3,8,14,19,25]]];
let n=0;
for (const [tab, ts] of shots) { await p.getByRole("tab",{name:tab}).click(); await p.getByRole("button",{name:"Pause"}).click(); for (const t of ts) { await p.getByRole("slider",{name:"Timeline"}).fill(String(t)); await p.screenshot({path:`e2e/screens/org-${n++}.png`, clip:{x:250,y:130,width:1100,height:540}}); } }
await b.close();
