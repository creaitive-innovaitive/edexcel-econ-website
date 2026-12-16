/* ---------- AD/AS ---------- */
const PA = Plot({ xmax: 110, ymax: 110, xl: "Real GDP", yl: "Price level" });
const SRAS = (s) => (x) => 10 + s + 0.8 * x, AD = (d) => (x) => 90 + d - 0.8 * x;
function adas(st) {
  const d = st.d || 0, s = st.s || 0, l = st.l || 0, L = st.L === undefined ? 50 : st.L;
  const eq = (d, s) => { const q = (80 + d - s) / 1.6; return [q, AD(d)(q)]; };
  let o = PA.axes();
  if (L) { o += PA.seg(L, 0, L, 100, "c3") + PA.label(L, 104, Math.abs(l) > 2 ? "LRAS1" : "LRAS", "lbl bd t3", "middle") + PA.tx(L, "Yfe");
    if (Math.abs(l) > 2) o += PA.seg(L + l, 0, L + l, 100, "c4 dash") + PA.label(L + l, 104, "LRAS2", "lbl bd t4", "middle"); }
  o += PA.curve(SRAS(0), "c3") + PA.label(96, SRAS(0)(96) + 7, Math.abs(s) > 2 ? "SRAS1" : "SRAS", "lbl bd t3", "end")
    + PA.curve(AD(0), "c1") + PA.label(96, AD(0)(96) + 7, Math.abs(d) > 2 ? "AD1" : "AD", "lbl bd t1");
  const [q1, p1] = eq(0, 0);
  o += PA.guide(q1, p1) + PA.dot(q1, p1) + PA.ty(p1, "P1") + (L === q1 ? "" : PA.tx(q1, "Y1"));
  if (Math.abs(d) > 2) o += PA.curve(AD(d), "c4") + PA.label(d > 0 ? 36 : 12, d > 0 ? AD(d)(36) + 6 : AD(d)(12) - 7, "AD2", "lbl bd t4");
  if (Math.abs(s) > 2) o += PA.curve(SRAS(s), "c2") + PA.label(s > 0 ? 72 : 96, SRAS(s)(s > 0 ? 72 : 96) + (s > 0 ? 7 : -7), "SRAS2", "lbl bd t2", "end");
  if (Math.abs(d) > 2 || Math.abs(s) > 2) { const [q, p] = eq(d, s); o += PA.guide(q, p) + PA.dot(q, p, "dot4") + PA.ty(p, Math.abs(p - p1) > 3 ? "P2" : "") + PA.tx(q, Math.abs(q - q1) > 3 ? "Y2" : ""); }
  return o;
}
const KY = (q) => q <= 40 ? 30 : 30 + (q - 40) ** 2 / 40;
function kpic(st) {
  const d = st.d || 0;
  let lo = 0, hi = 80;
  for (let i = 0; i < 40; i++) { const m = (lo + hi) / 2; AD(d)(m) > KY(m) ? (lo = m) : (hi = m); }
  const q = lo, p = q > 79.9 ? AD(d)(80) : KY(q);
  return PA.axes() + PA.curve(KY, "c3", 0, 80) + PA.seg(80, 70, 80, 105, "c3") + PA.label(80, 108, "LRAS", "lbl bd t3", "middle")
    + PA.curve(AD(d), "c1") + PA.label(14, AD(d)(14) + 7, "AD", "lbl bd t1") + PA.guide(q, p) + PA.dot(q, p) + PA.tx(q, "Y") + PA.ty(p, "P") + PA.tx(80, q > 75 ? "" : "Yfe");
}
/* scenario buttons driving a diagram */
function scen(el, list, draw = adas) {
  el.innerHTML = `<div class="row" role="group" aria-label="Scenarios"></div><svg viewBox="0 0 760 400" role="img" aria-label="Diagram for the chosen scenario"></svg><div class="verdict" aria-live="polite"></div>`;
  const row = $(".row", el), svg = $("svg", el), out = $(".verdict", el);
  const show = (i) => { svg.innerHTML = draw(list[i][1]); out.innerHTML = list[i][2]; $$("button", row).forEach((b, j) => b.classList.toggle("pri", i === j)); };
  list.forEach(([t], i) => { const b = document.createElement("button"); b.className = "b"; b.type = "button"; b.textContent = t; b.onclick = () => show(i); row.appendChild(b); });
  show(0);
}

(function () {
  const box = (x, y, w, t, cls) => SV.rect(x, y, w, 54, cls) + SV.text(x + w / 2, y + 33, t, "lbl bd", { "text-anchor": "middle" });
  const flow = (pts) => { const [x, y] = pts[pts.length - 1], [px, py] = pts[pts.length - 2], a = Math.atan2(y - py, x - px), h = (d) => [x - 14 * Math.cos(a + d), y - 14 * Math.sin(a + d)];
    return pts.slice(1).map((p, i) => SV.line(pts[i][0], pts[i][1], p[0], p[1], "c1")).join("") + SV.poly([[x, y], h(0.45), h(-0.45)], "dot1"); };
  $("#flowStatic").innerHTML = box(70, 140, 180, "Households", "f1") + box(510, 140, 180, "Firms", "f4")
    + flow([[600, 140], [600, 70], [160, 70], [160, 138]]) + SV.text(380, 56, "Income: wages, rent, interest, profit", "sm", { "text-anchor": "middle" })
    + flow([[160, 194], [160, 268], [600, 268], [600, 196]]) + SV.text(380, 292, "Spending on goods and services", "sm", { "text-anchor": "middle" })
    + SV.text(380, 160, "Injections: I, G, X", "lbl bd t3", { "text-anchor": "middle" }) + SV.text(380, 190, "Withdrawals: S, T, M", "lbl bd t2", { "text-anchor": "middle" });
})();
$("#adStatic").innerHTML = adas({ d: 24 });
function rounds(j, mpw, n = 8) {
  const c = 1 - mpw; let o = SV.line(40, 260, 740, 260, "c1");
  for (let i = 0; i < n; i++) { const v = j * c ** i, h = Math.max(1, 210 * v / j), x = 56 + i * 85;
    o += SV.rect(x, 260 - h, 60, h, i ? "f4" : "f1") + SV.text(x + 30, 252 - h, "£" + Lib.fmtN(v, 1), "lbl bd", { "text-anchor": "middle" }) + SV.text(x + 30, 280, "Round " + (i + 1), "sm", { "text-anchor": "middle" }); }
  return o;
}
Lib.stepper($("#st1"), { w: 760, h: 300, label: "Multiplier rounds", base: { n: 1 }, draw: (s) => rounds(10, 0.5, Math.round(s.n)), steps: [
  { cap: "The government spends £10bn on new hospitals. This is income for builders and suppliers.", s: {} },
  { cap: "With MPW = 0.5, they spend £5bn on domestic output: income for someone else.", s: { n: 2 } },
  { cap: "Half of that is spent again, and each round gets smaller.", s: { n: 4 } },
  { cap: "The rounds add up towards £20bn: a multiplier of 2.", s: { n: 8 } },
] });
Lib.stepper($("#st2"), { w: 760, h: 400, label: "Capacity and the multiplier", base: { d: -30 }, draw: (s) => kpic(s), steps: [
  { cap: "Plenty of spare capacity.", s: {} },
  { cap: "An injection plus multiplier effects shift AD: mainly extra output.", s: { d: -12 } },
  { cap: "Near capacity to begin with.", s: { d: 24 } },
  { cap: "A further shift of AD now goes mostly into higher prices.", s: { d: 52 } },
] });
const M = { j: 10, s: 0.1, t: 0.2, m: 0.2 };
function mlab() { const w = M.s + M.t + M.m, k = 1 / w;
  $("#mSvg").innerHTML = rounds(M.j, w);
  $("#mOut").innerHTML = `MPW = ${w.toFixed(2)}, MPC = ${(1 - w).toFixed(2)}, multiplier <b>${Lib.fmtN(k, 2)}</b>. National income may rise by <b>£${Lib.fmtN(M.j * k, 1)}bn</b> in total.`; }
[["#slJ", "j", "Injection ", 5, 50, 5, (v) => "£" + v + "bn"], ["#slS", "s", "MPS ", 0.05, 0.3, 0.05, (v) => v.toFixed(2)], ["#slT", "t", "MPT ", 0.05, 0.4, 0.05, (v) => v.toFixed(2)], ["#slM", "m", "MPM ", 0.05, 0.3, 0.05, (v) => v.toFixed(2)]]
  .forEach(([el, k, label, min, max, step, fmt]) => Lib.slider($(el), { id: "mp" + k, label, min, max, step, value: M[k], fmt, onInput: (v) => { M[k] = v; mlab(); } }));
scen($("#lab"), [
  ["Exports boom", { d: 24 }, "An injection rises: <b>AD right</b>. Output and price level may rise."],
  ["Saving rises", { d: -22 }, "A withdrawal rises: <b>AD left</b>. Output and price level may fall."],
  ["Oil shock", { s: 26 }, "Costs rise: <b>SRAS left</b>. Price level up, output down."],
  ["Cheaper inputs", { s: -24 }, "<b>SRAS right</b>. Price level down, output up."],
  ["Investment in capacity", { d: 18, l: 18, s: -11 }, "Investment raises <b>AD</b> now and, later, <b>LRAS</b>: output may grow with less price pressure."],
]);
/* ---------- practise ---------- */
Lib.classify($("#cl1"), { prompt: "Sort each flow.", buckets: [{"label": "Injection"}, {"label": "Withdrawal"}, {"label": "Neither"}], items: [{"text": "A firm builds a new warehouse", "b": 0}, {"text": "Overseas students pay UK fees", "b": 0}, {"text": "The government builds a school", "b": 0}, {"text": "Households add to savings accounts", "b": 1}, {"text": "VAT paid on a television", "b": 1}, {"text": "A family buys an imported car", "b": 1}, {"text": "A household buys bread from a local baker", "b": 2}] });
Lib.classify($("#cl2"), { prompt: "Sort each example.", buckets: [{"label": "Income"}, {"label": "Wealth"}], items: [{"text": "A monthly salary", "b": 0}, {"text": "Rent received from a tenant", "b": 0}, {"text": "Dividends paid this year", "b": 0}, {"text": "The value of a house", "b": 1}, {"text": "Shares held in a fund", "b": 1}, {"text": "Money already in a savings account", "b": 1}] });
Lib.match($("#m1"), { prompt: "Match each term to its meaning.", pairs: [["Circular flow", "Movement of spending and income around the economy"], ["Equilibrium output", "Where AD equals AS"], ["Multiplier", "Change in national income divided by the initial change in injections"], ["MPC", "Share of extra income consumed"], ["MPW", "MPS plus MPT plus MPM"], ["Wealth", "Stock of assets owned"]] });
Lib.order($("#o1"), { prompt: "Order the chain of reasoning.", items: ["Firms cut investment", "Suppliers of capital goods lose orders", "Their workers' incomes fall", "Those workers spend less", "Other firms lose sales and may cut jobs", "National income falls by more than the first cut"], done: "The multiplier works downwards as well as upwards." });
Lib.calc($("#ca1"), { qs: [{"q": "MPC = 0.8. Calculate the multiplier.", "a": 5, "unit": "", "sol": "1 ÷ (1 − 0.8) = <b>5</b>"}, {"q": "MPS = 0.1, MPT = 0.2, MPM = 0.1. Calculate the multiplier.", "a": 2.5, "unit": "", "sol": "MPW = 0.4. 1 ÷ 0.4 = <b>2.5</b>"}, {"q": "With a multiplier of 2.5, investment rises by £8bn. Calculate the change in national income.", "a": 20, "unit": "£bn", "sol": "8 × 2.5 = <b>£20bn</b>"}, {"q": "National income rises by £45bn after an injection of £30bn. Calculate the multiplier.", "a": 1.5, "unit": "", "sol": "45 ÷ 30 = <b>1.5</b>"}, {"q": "The government wants national income to rise by £24bn. MPW = 0.6. What rise in spending is needed?", "a": 14.4, "unit": "£bn", "sol": "Multiplier = 1.667. 24 × 0.6 = <b>£14.4bn</b>"}] });
Lib.quiz($("#qz1"), { qs: [{"q": "Which is an injection?", "opts": ["Saving", "Exports", "Imports", "Taxation"], "a": 1, "why": "It adds spending to the flow."}, {"q": "Equilibrium national income is where:", "opts": ["S = I only", "Injections equal withdrawals", "G = T only", "X = M only"], "a": 1, "why": "Total J equals total W."}, {"q": "MPC = 0.75 gives a multiplier of:", "opts": ["0.75", "1.33", "4", "7.5"], "a": 2, "why": "1 / 0.25."}, {"q": "A rise in the MPM will:", "opts": ["Raise the multiplier", "Lower the multiplier", "Not affect it", "Make it negative"], "a": 1, "why": "More leaks abroad."}, {"q": "Wealth is:", "opts": ["A flow", "A stock", "A tax", "An injection"], "a": 1, "why": "It is measured at a point in time."}, {"q": "If withdrawals exceed injections, income tends to:", "opts": ["Rise", "Fall", "Stay fixed", "Double"], "a": 1, "why": "Spending leaks faster than it is added."}, {"q": "A leftward shift of SRAS gives:", "opts": ["Higher output, lower prices", "Lower output, higher prices", "Both higher", "Both lower"], "a": 1, "why": "A cost shock."}] });
Lib.cards($("#fc1"), { cards: [["National income", "The total income earned from producing a country's output."], ["Circular flow", "The flow of spending, output and income between households and firms."], ["Income", "A flow of money received over time."], ["Wealth", "A stock of assets."], ["Injection", "Spending added to the circular flow: I, G, X."], ["Withdrawal", "Leakage from the flow: S, T, M."], ["Equilibrium", "No tendency for output to change."], ["Multiplier", "Ratio of change in income to initial change in injections."], ["MPS", "Share of extra income saved."], ["MPT", "Share of extra income taken in tax."], ["MPM", "Share of extra income spent on imports."]] });
