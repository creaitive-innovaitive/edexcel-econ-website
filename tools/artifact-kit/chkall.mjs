// Runs chk2.js on every page with SVGs in headless Chrome.  node tools/artifact-kit/chkall.mjs [slug ...]
// Writes {slug: {issues, errors}} for pages with problems to $CHK_OUT (default chkall.json).
import { spawn } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "../..");
// pages get the same label tidying as the built site
const declutter = fs.readFileSync(path.join(root, "tools/declutter.js"), "utf8");
const chk = fs.readFileSync(path.join(import.meta.dirname, "chk2.js"), "utf8");
const WORKERS = +process.env.CHK_WORKERS || 4;
let slugs = process.argv.slice(2);
if (!slugs.length) slugs = fs.readdirSync(path.join(root, "artifacts_src")).filter((s) => {
  const f = path.join(root, "artifacts_src", s, "index.html");
  return fs.existsSync(f) && /<svg|SV\.|createElementNS/.test(fs.readFileSync(f, "utf8"));
});

const profile = fs.mkdtempSync(path.join(os.tmpdir(), "chk-"));
const chrome = spawn("/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", ["--headless=new", "--remote-debugging-port=0", "--user-data-dir=" + profile, "--window-size=1200,900", "--no-first-run", "--disable-background-timer-throttling", "--disable-renderer-backgrounding", "--disable-backgrounding-occluded-windows", "about:blank"], { stdio: ["ignore", "ignore", "pipe"] });
const wsUrl = await new Promise((r) => chrome.stderr.on("data", (d) => { const m = String(d).match(/ws:\/\/\S+/); if (m) r(m[0]); }));
const ws = new WebSocket(wsUrl);
await new Promise((r) => (ws.onopen = r));
let id = 0; const pending = new Map(), errors = new Map();
ws.onmessage = (e) => {
  const m = JSON.parse(e.data);
  if (m.id) { pending.get(m.id)?.(m); pending.delete(m.id); }
  else if (m.method === "Runtime.exceptionThrown") errors.get(m.sessionId)?.push(m.params.exceptionDetails.exception?.description?.split("\n")[0]);
};
const send = (method, params = {}, sessionId) => new Promise((r) => { pending.set(++id, r); ws.send(JSON.stringify({ id, method, params, sessionId })); });

const out = {}; let done = 0;
async function worker() {
  const { result: { targetId } } = await send("Target.createTarget", { url: "about:blank", newWindow: true });
  const { result: { sessionId } } = await send("Target.attachToTarget", { targetId, flatten: true });
  await send("Runtime.enable", {}, sessionId);
  await send("Page.enable", {}, sessionId);
  // background tabs throttle timers and animation frames, which stalls steppers
  await send("Emulation.setFocusEmulationEnabled", { enabled: true }, sessionId);
  // steppers jump straight to each step, so nothing is measured mid-animation
  await send("Emulation.setEmulatedMedia", { features: [{ name: "prefers-reduced-motion", value: "reduce" }] }, sessionId);
  const run = async (expression) => (await send("Runtime.evaluate", { expression, awaitPromise: true, returnByValue: true }, sessionId)).result?.result?.value;
  for (let slug; (slug = slugs.shift()); ) {
    errors.set(sessionId, []);
    await send("Page.navigate", { url: "file://" + path.join(root, "artifacts_src", slug, "index.html") }, sessionId);
    await new Promise((r) => setTimeout(r, 900));
    await run(`document.querySelectorAll("details").forEach((d) => (d.open = true)); document.querySelectorAll("[role=tabpanel]").forEach((p) => (p.hidden = false));`);
    await run(declutter);
    const res = await Promise.race([run(chk + ";(async()=>{for(let i=0;i<900&&!window.__chk;i++)await new Promise(r=>setTimeout(r,100));return window.__chk})()"), new Promise((r) => setTimeout(r, 100000))]);
    const issues = res ? JSON.parse(res).issues : ["checker did not finish"];
    const errs = errors.get(sessionId);
    if (issues.length || errs.length) out[slug] = { issues, errors: errs };
    if (++done % 50 === 0) console.log(done);
  }
}
await Promise.all(Array.from({ length: WORKERS }, worker));
const file = process.env.CHK_OUT || "chkall.json";
fs.writeFileSync(file, JSON.stringify(out, null, 1));
console.log(done, "pages,", Object.keys(out).length, "with problems ->", file);
chrome.kill();
process.exit();
