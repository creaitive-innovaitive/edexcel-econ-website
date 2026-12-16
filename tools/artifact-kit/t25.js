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

const PC = Plot({ xmax: 100, ymax: 100, H: 340, xl: "Time", yl: "Real GDP" });
const TREND = (x) => 25 + 0.55 * x, CYC = (x) => TREND(x) + 11 * Math.sin(x / 8);
function cycle(at) {
  let o = PC.axes() + PC.curve(TREND, "c3 dash") + PC.curve(CYC, "c1") + PC.label(92, TREND(92) - 9, "trend", "lbl bd t3")
    + PC.label(14, CYC(14) + 7, "boom", "lbl bd t2", "middle") + PC.label(37, CYC(37) - 8, "recession", "lbl bd t4", "middle");
  if (at >= 0) o += PC.dot(at, CYC(at), "dot4") + PC.seg(at, TREND(at), at, CYC(at), "c2");
  return o;
}
$("#cycleStatic").innerHTML = cycle(-1);
$("#lrStatic").innerHTML = adas({ d: 20, l: 18, s: -9 });
$("#gapStatic").innerHTML = adas({ d: -28 });
Lib.stepper($("#st1"), { w: 760, h: 340, label: "Trade cycle", base: { x: 0 }, draw: (s) => cycle(s.x), steps: [
  { cap: "Output is on trend: no output gap.", s: {} },
  { cap: "<b>Boom</b>: output above trend, a positive output gap. Inflation pressure builds.", s: { x: 13 } },
  { cap: "<b>Slowdown and recession</b>: output falls below trend, a negative output gap.", s: { x: 37 } },
  { cap: "<b>Recovery</b>: output grows faster than trend and the gap closes.", s: { x: 50 } },
] });
Lib.stepper($("#st2"), { w: 760, h: 400, label: "Actual and potential growth", base: { d: 0, l: 0, s: 0 }, draw: (s) => adas(s), steps: [
  { cap: "Equilibrium at full employment.", s: {} },
  { cap: "Investment and skills raise potential: LRAS and SRAS shift right.", s: { l: 20, s: -32 } },
  { cap: "AD rises too, so the new capacity is used: actual growth with limited price pressure.", s: { l: 20, s: -12, d: 20 } },
] });
Lib.slider($("#slG"), { id: "growth", label: "Annual real growth rate ", min: 0.5, max: 8, step: 0.5, value: 2, fmt: (v) => v.toFixed(1) + "%", onInput: (g) => {
  const d = Math.log(2) / Math.log(1 + g / 100);
  $("#gOut").innerHTML = `Real GDP doubles in about <b>${Math.round(d)} years</b>. After 25 years an index of 100 becomes <b>${Math.round(100 * (1 + g / 100) ** 25)}</b>.`;
} });
scen($("#lab"), [
  ["Consumer boom", { d: 24 }, "<b>Actual growth</b> from higher AD. Capacity is unchanged, so inflation pressure may rise."],
  ["Export surge", { d: 20 }, "<b>Export-led</b> actual growth through net trade."],
  ["New technology", { l: 22, s: -35 }, "<b>Potential growth</b>: LRAS shifts right."],
  ["Investment drive", { d: 18, l: 18, s: -11 }, "<b>Both</b>: AD now, capacity later."],
  ["Recession", { d: -28 }, "Negative growth and a <b>negative output gap</b>."],
]);
/* ---------- practise ---------- */
Lib.classify($("#cl1"), { prompt: "Sort each cause.", buckets: [{"label": "Mainly actual"}, {"label": "Mainly potential"}], items: [{"text": "A cut in income tax raises spending", "b": 0}, {"text": "Households run down savings", "b": 0}, {"text": "A rise in orders from abroad uses idle factories", "b": 0}, {"text": "Apprenticeships raise skills", "b": 1}, {"text": "A new high-speed broadband network", "b": 1}, {"text": "More older people stay in work", "b": 1}, {"text": "Research produces a new production method", "b": 1}] });
Lib.classify($("#cl2"), { prompt: "Sort each indicator.", buckets: [{"label": "Boom"}, {"label": "Recession"}], items: [{"text": "Widespread labour shortages", "b": 0}, {"text": "Imports rising quickly", "b": 0}, {"text": "Tax receipts above forecast", "b": 0}, {"text": "House prices climbing fast", "b": 0}, {"text": "Business failures rise", "b": 1}, {"text": "Real GDP falls for two quarters", "b": 1}, {"text": "Benefit claims climb", "b": 1}, {"text": "Firms cancel investment", "b": 1}] });
Lib.match($("#m1"), { prompt: "Match each term to its meaning.", pairs: [["Actual growth", "Percentage change in real GDP"], ["Potential growth", "Rise in the economy's capacity"], ["Trend growth", "Average long-run growth of potential output"], ["Output gap", "Actual minus potential output"], ["Export-led growth", "Growth driven by rising overseas sales"], ["Sustainable growth", "Growth that does not harm future generations' ability to grow"]] });
Lib.order($("#o1"), { prompt: "Order the chain of reasoning.", items: ["Firms invest in new machinery", "Capital per worker rises", "Productivity increases", "LRAS shifts right", "Real incomes can rise without higher inflation", "Living standards may improve"], done: "The gain depends on demand being there and on how incomes are shared." });
Lib.calc($("#ca1"), { qs: [{"q": "Real GDP rises from £2,000bn to £2,040bn. Calculate the growth rate.", "a": 2, "unit": "%", "sol": "40 ÷ 2,000 × 100 = <b>2%</b>"}, {"q": "Nominal GDP grows 6% and prices rise 4%. Approximate real growth.", "a": 2, "unit": "%", "sol": "6 − 4 = about <b>2%</b>"}, {"q": "Real GDP grows 3% and population grows 1%. Approximate growth in real GDP per head.", "a": 2, "unit": "%", "sol": "3 − 1 = about <b>2%</b>"}, {"q": "Actual GDP is £1,940bn and potential GDP £2,000bn. Calculate the output gap as a percentage of potential.", "a": -3, "unit": "%", "sol": "(1,940 − 2,000) ÷ 2,000 × 100 = <b>−3%</b>"}, {"q": "An economy grows 10% from £500bn and then falls 10%. Calculate final GDP.", "a": 495, "unit": "£bn", "sol": "550 × 0.9 = <b>£495bn</b>"}] });
Lib.quiz($("#qz1"), { qs: [{"q": "Potential growth is shown by:", "opts": ["A movement along the PPF", "An outward shift of the PPF", "A point inside the PPF", "A fall in AD"], "a": 1, "why": "Capacity expands."}, {"q": "A negative output gap means:", "opts": ["GDP is above potential", "GDP is below potential", "Prices are falling", "Exports are zero"], "a": 1, "why": "There is spare capacity."}, {"q": "A common definition of recession is:", "opts": ["One month of falling GDP", "Two successive quarters of falling real GDP", "Rising inflation", "A trade deficit"], "a": 1, "why": "Real output falls over two quarters."}, {"q": "Output gaps are hard to measure because:", "opts": ["GDP is secret", "Potential output cannot be observed", "Prices never change", "There is no data"], "a": 1, "why": "It must be estimated."}, {"q": "In a boom, imports are likely to:", "opts": ["Fall", "Rise", "Stop", "Not change"], "a": 1, "why": "Spending on foreign goods rises."}, {"q": "A benefit of growth for government is:", "opts": ["Lower tax revenue", "Higher tax revenue", "Higher benefit claims", "A higher debt ratio"], "a": 1, "why": "Incomes and spending are higher."}, {"q": "Export-led growth may leave an economy:", "opts": ["Exposed to foreign demand", "With no imports", "Without firms", "Free of cycles"], "a": 0, "why": "It depends on trading partners."}] });
Lib.cards($("#fc1"), { cards: [["Economic growth", "A rise in real GDP."], ["Real GDP", "Output adjusted for inflation."], ["GDP per capita", "GDP divided by population."], ["Actual growth", "Change in output actually produced."], ["Potential growth", "Change in productive capacity."], ["Trend growth", "Long-run average rate of potential growth."], ["Positive output gap", "Actual output above sustainable capacity."], ["Negative output gap", "Actual output below capacity."], ["Trade cycle", "Fluctuations in real GDP around the trend."], ["Boom", "Period of rapid growth."], ["Recession", "Falling real GDP, often two quarters."], ["Export-led growth", "Growth driven by exports."]] });
