import { createRequire } from "node:module"; const { chromium } = createRequire(import.meta.url)("playwright");
const b = await chromium.launch(); const p = await b.newPage({viewport:{width:1600,height:900}});
await p.goto("http://localhost:3111"); await p.getByRole("button",{name:"Account"}).waitFor();
const go = async (title, id, tab, t, out) => { await p.getByText(title).first().click(); await p.getByTestId("teach-"+id).click(); await p.getByRole("tab",{name:tab}).click(); await p.getByRole("button",{name:"Pause"}).click(); await p.getByRole("slider",{name:"Timeline"}).fill(String(t)); await p.screenshot({path:"e2e/screens/"+out}); await p.keyboard.press("Escape"); };
await go("Structure and Physiography","c11-ind-ch2",/Three geological/,17,"cin-india.png");
await go("Climate of India","c11-ind-ch4",/Why a monsoon/,16,"cin-monsoon.png");
await go("Distribution of Oceans","c11-phys-ch4",/Sea-floor/,12,"cin-sfs.png");
await b.close();
