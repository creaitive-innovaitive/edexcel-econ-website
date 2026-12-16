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

$("#dpStatic").innerHTML = adas({ d: 24, L: 0 });
$("#cpStatic").innerHTML = adas({ s: 24, L: 0 });
Lib.stepper($("#st1"), { w: 760, h: 400, label: "Demand-pull inflation", base: { d: 0 }, draw: (s) => adas({ d: s.d, L: 0 }), steps: [
  { cap: "The starting price level is P1.", s: {} },
  { cap: "Low interest rates and confidence raise consumption and investment.", s: { d: 14 } },
  { cap: "AD shifts right. Firms raise output and prices: <b>demand-pull inflation</b>.", s: { d: 30 } },
] });
Lib.stepper($("#st2"), { w: 760, h: 400, label: "Cost-push inflation", base: { s: 0 }, draw: (s) => adas({ s: s.s, L: 0 }), steps: [
  { cap: "The starting price level is P1.", s: {} },
  { cap: "The world price of energy jumps.", s: { s: 14 } },
  { cap: "SRAS shifts left: prices rise while output falls: <b>cost-push inflation</b>.", s: { s: 30 } },
] });
const CAT = [["Food", 20, 5], ["Housing and energy", 30, 8], ["Transport", 30, 2], ["Leisure", 20, 1]];
function idx() { const tw = CAT.reduce((a, c) => a + c[1], 0), r = tw ? CAT.reduce((a, c) => a + c[1] * c[2], 0) / tw : 0;
  $("#iOut").innerHTML = `Weights total ${tw} (scaled to 100%). Your inflation rate is <b>${Lib.fmtN(r, 1)}%</b>; the price index moves from 100 to <b>${Lib.fmtN(100 + r, 1)}</b>.`; }
CAT.forEach((c, i) => { [["w" + i, c[0] + ": weight ", 0, 60, 5, 1, (v) => v], ["p" + i, c[0] + ": price change ", -10, 20, 1, 2, (v) => v + "%"]].forEach(([id, label, min, max, step, k, fmt]) => {
  const d = document.createElement("div"); $("#weights").appendChild(d);
  Lib.slider(d, { id, label, min, max, step, value: c[k], fmt, onInput: (v) => { c[k] = v; idx(); } });
}); });
scen($("#lab"), [
  ["Tax cut", { d: 22, L: 0 }, "<b>Demand-pull</b>: households spend more."],
  ["Oil price shock", { s: 26, L: 0 }, "<b>Cost-push</b>: costs rise for most firms."],
  ["Currency falls", { s: 18, L: 0 }, "Mainly <b>cost-push</b> through dearer imports; net exports may also raise AD."],
  ["Rapid money growth", { d: 28, L: 0 }, "<b>Money supply</b>: extra money and credit may raise spending faster than output."],
  ["Demand collapses", { d: -28, L: 0 }, "Price pressure falls: disinflation, or deflation if prices actually drop."],
  ["Falling input costs", { s: -24, L: 0 }, "Lower costs: the price level falls while output rises."],
]);
/* ---------- practise ---------- */
Lib.classify($("#cl1"), { prompt: "Sort each cause.", buckets: [{"label": "Demand-pull"}, {"label": "Cost-push"}], items: [{"text": "A consumer spending boom", "b": 0}, {"text": "A large rise in government spending", "b": 0}, {"text": "Very low interest rates", "b": 0}, {"text": "A surge in export orders", "b": 0}, {"text": "A jump in world gas prices", "b": 1}, {"text": "Pay rises well above productivity", "b": 1}, {"text": "A rise in VAT", "b": 1}, {"text": "Dearer imported components after a depreciation", "b": 1}] });
Lib.classify($("#cl2"), { prompt: "Sort each set of annual figures.", buckets: [{"label": "Rising inflation"}, {"label": "Disinflation"}, {"label": "Deflation"}], items: [{"text": "The rate goes from 2% to 5%", "b": 0}, {"text": "The rate goes from 9% to 4%", "b": 1}, {"text": "The rate goes from 3% to 1%", "b": 1}, {"text": "The rate is −2%", "b": 2}, {"text": "The price index falls from 104 to 103", "b": 2}] });
Lib.match($("#m1"), { prompt: "Match each term to its meaning.", pairs: [["CPI", "The UK's target measure of consumer prices"], ["RPI", "Older index that includes mortgage interest"], ["Weight", "Share of spending given to an item"], ["Real wage", "Wage adjusted for inflation"], ["Fiscal drag", "More income taxed as earnings rise with frozen thresholds"], ["Menu costs", "Costs to firms of changing prices"]] });
Lib.order($("#o1"), { prompt: "Order the chain of reasoning.", items: ["Energy prices push up the cost of living", "Workers expect high inflation to continue", "They seek larger pay rises", "Firms' labour costs increase", "Firms raise prices to protect margins", "Inflation persists and pay demands rise again"], done: "Weak bargaining power or falling demand may break the spiral." });
Lib.calc($("#ca1"), { qs: [{"q": "The price index rises from 120 to 126. Calculate the inflation rate.", "a": 5, "unit": "%", "sol": "6 ÷ 120 × 100 = <b>5%</b>"}, {"q": "Food (weight 25%) rises 8% and everything else (75%) rises 2%. Calculate inflation.", "a": 3.5, "unit": "%", "sol": "0.25 × 8 + 0.75 × 2 = <b>3.5%</b>"}, {"q": "Pay rises 4% while inflation is 6%. Approximate the change in real pay.", "a": -2, "unit": "%", "sol": "4 − 6 = about <b>−2%</b>"}, {"q": "Savings earn 3% and inflation is 5%. Approximate the real interest rate.", "a": -2, "unit": "%", "sol": "3 − 5 = <b>−2%</b>"}, {"q": "A basket cost £400 and inflation is 3.5%. Calculate its new cost.", "a": 414, "unit": "£", "sol": "400 × 1.035 = <b>£414</b>"}] });
Lib.quiz($("#qz1"), { qs: [{"q": "Disinflation means:", "opts": ["Prices falling", "Prices rising more slowly", "Prices unchanged", "Prices rising faster"], "a": 1, "why": "The rate falls but stays positive."}, {"q": "Deflation means:", "opts": ["A falling general price level", "A falling inflation rate above zero", "Lower interest rates", "Lower output only"], "a": 0, "why": "Inflation is negative."}, {"q": "Which does CPI exclude?", "opts": ["Food", "Mortgage interest", "Clothing", "Fuel"], "a": 1, "why": "RPI includes it."}, {"q": "Weights in the CPI reflect:", "opts": ["Shares of household spending", "Profit margins", "Import volumes", "Tax rates"], "a": 0, "why": "Bigger items count for more."}, {"q": "A depreciation is likely to cause:", "opts": ["Cost-push inflation", "Deflation", "Lower import prices", "No price change"], "a": 0, "why": "Imports cost more."}, {"q": "Who is likely to gain from unexpected inflation?", "opts": ["Savers", "Borrowers with fixed rates", "Lenders at fixed rates", "Those on fixed incomes"], "a": 1, "why": "The real value of debt falls."}, {"q": "In MV = PT, monetarists assume:", "opts": ["V and T are fairly stable", "M never changes", "P is fixed", "T falls quickly"], "a": 0, "why": "So M drives P."}] });
Lib.cards($("#fc1"), { cards: [["Inflation", "A sustained rise in the general price level."], ["Deflation", "A sustained fall in the general price level."], ["Disinflation", "A fall in the rate of inflation."], ["CPI", "Weighted index of consumer prices; UK target measure."], ["CPIH", "CPI including owner-occupiers' housing costs."], ["RPI", "Older price index including mortgage interest."], ["Demand-pull inflation", "Caused by AD growing faster than capacity."], ["Cost-push inflation", "Caused by rising costs of production."], ["Real income", "Income adjusted for inflation."], ["Money supply", "The stock of money in the economy."], ["Index number", "A figure showing change relative to a base of 100."]] });
