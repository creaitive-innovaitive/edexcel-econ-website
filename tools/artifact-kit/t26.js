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

const PH = Plot({ xmax: 12, ymax: 10, xl: "Unemployment rate (%)", yl: "Inflation rate (%)" });
const PHC = (u) => 24 / u - 1;
function phil(u) {
  const inf = PHC(u);
  return PH.axes() + PH.curve(PHC, "c1", 2.2, 12) + PH.label(10, PHC(10) + 0.8, "SRPC", "lbl bd t1") + PH.guide(u, inf) + PH.dot(u, inf, "dot4") + PH.tx(u, Lib.fmtN(u, 1) + "%") + PH.ty(inf, Lib.fmtN(inf, 1) + "%");
}
$("#phStatic").innerHTML = phil(5);
$("#adStatic").innerHTML = adas({ d: 24 });
$("#ssStatic").innerHTML = adas({ l: 22, s: -35 });
Lib.stepper($("#st1"), { w: 760, h: 400, label: "Contractionary monetary policy", base: { d: 0 }, draw: (s) => adas({ d: s.d }), steps: [
  { cap: "Inflation is above target.", s: {} },
  { cap: "The MPC raises Bank Rate. Borrowing costs rise and saving is rewarded.", s: { d: -10 } },
  { cap: "Consumption, investment and net exports weaken. AD shifts left: less price pressure, but lower output.", s: { d: -26 } },
] });
Lib.stepper($("#st2"), { w: 760, h: 400, label: "Supply-side policy", base: { l: 0, s: 0, d: 0 }, draw: (s) => adas(s), steps: [
  { cap: "Starting equilibrium.", s: {} },
  { cap: "Training and infrastructure raise productivity. Costs fall and SRAS shifts right.", s: { s: -16 } },
  { cap: "Capacity grows: LRAS shifts right. The price level is lower and output higher.", s: { s: -35, l: 22 } },
] });
Lib.slider($("#slU"), { id: "phu", label: "Unemployment rate ", min: 2.5, max: 11, step: 0.5, value: 5, fmt: (v) => v.toFixed(1) + "%", onInput: (u) => {
  $("#phSvg").innerHTML = phil(u);
  const i = PHC(u);
  $("#phOut").innerHTML = `On this invented curve, inflation is <b>${Lib.fmtN(i, 1)}%</b>. ` + (i > 3 ? "Unemployment is low, but inflation is well above a 2% target." : i < 1 ? "Inflation is very low, at the cost of more people out of work." : "Inflation is close to the target.");
} });
scen($("#lab"), [
  ["Cut Bank Rate", { d: 22 }, "Expansionary monetary: AD right. Watch inflation and the current account."],
  ["Raise income tax", { d: -20 }, "Contractionary fiscal: AD left. The deficit may narrow but growth slows."],
  ["Quantitative easing", { d: 18 }, "Lower long-term rates and higher asset prices may raise spending."],
  ["Apprenticeships", { l: 20, s: -32 }, "Interventionist supply-side: capacity grows, with a long lag."],
  ["Deregulation", { l: 14, s: -22 }, "Market-based supply-side: lower costs; possible risks to workers or the environment."],
  ["Public rail investment", { d: 18, l: 16, s: -8 }, "Raises AD now and AS later."],
]);
/* ---------- practise ---------- */
Lib.classify($("#cl1"), { prompt: "Sort each measure.", buckets: [{"label": "Monetary"}, {"label": "Fiscal (demand)"}, {"label": "Market-based supply-side"}, {"label": "Interventionist supply-side"}], items: [{"text": "Raising Bank Rate", "b": 0}, {"text": "Buying government bonds with new money", "b": 0}, {"text": "A temporary VAT cut", "b": 1}, {"text": "A one-off payment to households", "b": 1}, {"text": "Privatising a state firm", "b": 2}, {"text": "Removing planning rules", "b": 2}, {"text": "Cutting corporation tax to reward investment", "b": 2}, {"text": "Funding technical colleges", "b": 3}, {"text": "State spending on broadband", "b": 3}, {"text": "Grants for research", "b": 3}] });
Lib.classify($("#cl2"), { prompt: "Sort each tax.", buckets: [{"label": "Direct"}, {"label": "Indirect"}], items: [{"text": "Income tax", "b": 0}, {"text": "Corporation tax", "b": 0}, {"text": "Capital gains tax", "b": 0}, {"text": "Inheritance tax", "b": 0}, {"text": "VAT", "b": 1}, {"text": "Fuel duty", "b": 1}, {"text": "Tobacco duty", "b": 1}, {"text": "Sugar levy on soft drinks", "b": 1}] });
Lib.match($("#m1"), { prompt: "Match each term to its meaning.", pairs: [["Quantitative easing", "Creating money to buy financial assets"], ["Fiscal deficit", "Government spending above revenue in a year"], ["National debt", "The stock of past borrowing not yet repaid"], ["Crowding out", "Government borrowing reducing private spending"], ["Supply-side policy", "Action to raise productive potential"], ["Phillips curve", "Trade-off between unemployment and inflation"]] });
Lib.order($("#o1"), { prompt: "Order the chain of reasoning.", items: ["The Bank of England creates central bank reserves", "It buys government bonds from investors", "Bond prices rise and their yields fall", "Long-term borrowing costs fall and asset prices rise", "Spending by households and firms may rise", "AD shifts right"], done: "Banks may still be slow to lend, so the effect is uncertain." });
Lib.calc($("#ca1"), { qs: [{"q": "Government revenue is £1,100bn and spending £1,250bn. Calculate the deficit.", "a": 150, "unit": "£bn", "sol": "1,250 − 1,100 = <b>£150bn</b>"}, {"q": "A deficit of £150bn with GDP of £3,000bn is what percentage?", "a": 5, "unit": "%", "sol": "150 ÷ 3,000 × 100 = <b>5%</b>"}, {"q": "Debt is £2,850bn and GDP £3,000bn. Calculate the debt to GDP ratio.", "a": 95, "unit": "%", "sol": "2,850 ÷ 3,000 × 100 = <b>95%</b>"}, {"q": "Bank Rate rises from 3.75% to 4%. By how many basis points?", "a": 25, "unit": "", "sol": "0.25 percentage points = <b>25</b> basis points"}, {"q": "A £200,000 interest-only mortgage rate rises from 4% to 5%. Calculate the rise in annual interest.", "a": 2000, "unit": "£", "sol": "1% of £200,000 = <b>£2,000</b>"}] });
Lib.quiz($("#qz1"), { qs: [{"q": "Who sets the UK inflation target?", "opts": ["The MPC", "The government", "The IMF", "Commercial banks"], "a": 1, "why": "The Bank decides how to meet it."}, {"q": "Which is fiscal policy?", "opts": ["Changing Bank Rate", "Changing VAT", "Quantitative easing", "Quantitative tightening"], "a": 1, "why": "Tax is a fiscal tool."}, {"q": "QE is intended to:", "opts": ["Raise long-term rates", "Lower long-term rates", "Raise taxes", "Cut the money supply"], "a": 1, "why": "Bond buying pushes yields down."}, {"q": "A direct tax is levied on:", "opts": ["Spending", "Income or wealth", "Imports only", "Carbon only"], "a": 1, "why": "It is paid on income and wealth."}, {"q": "Which is interventionist supply-side?", "opts": ["Privatisation", "State-funded training", "Deregulation", "Lower top tax rates"], "a": 1, "why": "Government acts directly."}, {"q": "The short-run Phillips curve suggests:", "opts": ["Lower unemployment may mean higher inflation", "Both always fall", "No relationship", "Higher growth lowers imports"], "a": 0, "why": "A possible trade-off."}, {"q": "A weakness of supply-side policy is:", "opts": ["Long time lags", "Instant effects", "It cannot affect LRAS", "No cost"], "a": 0, "why": "Skills and infrastructure take years."}, {"q": "The MPC meets about:", "opts": ["Once a year", "Eight times a year", "Weekly", "Twice a year"], "a": 1, "why": "Eight scheduled meetings."}] });
Lib.cards($("#fc1"), { cards: [["Monetary policy", "Central bank control of interest rates and money to meet objectives."], ["Bank Rate", "The interest rate the Bank of England pays on reserves."], ["Quantitative easing", "Asset purchases with newly created money."], ["Fiscal policy", "Government use of spending and taxation."], ["Budget deficit", "Spending above revenue."], ["Budget surplus", "Revenue above spending."], ["Direct tax", "Tax on income or wealth."], ["Indirect tax", "Tax on spending."], ["Market-based policy", "Supply-side policy using freer markets and incentives."], ["Interventionist policy", "Supply-side policy using government action."], ["Short-run Phillips curve", "Inverse relationship between unemployment and inflation."], ["Trade-off", "Gaining on one objective at the cost of another."], ["Austerity", "Policies to cut a deficit through spending cuts or tax rises."]] });
