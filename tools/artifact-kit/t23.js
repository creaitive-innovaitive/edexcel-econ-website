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

$("#srStatic").innerHTML = adas({ s: 24, L: 0 });
$("#clStatic").innerHTML = adas({ d: 24 });
$("#keStatic").innerHTML = kpic({ d: 0 });
Lib.stepper($("#st1"), { w: 760, h: 400, label: "Supply shock", base: { s: 0 }, draw: (s) => adas({ s: s.s, L: 0 }), steps: [
  { cap: "The economy is in equilibrium.", s: {} },
  { cap: "Energy prices jump. Costs rise for most firms.", s: { s: 14 } },
  { cap: "SRAS shifts left: the price level rises while real output falls. This is sometimes called stagflation.", s: { s: 30 } },
] });
Lib.stepper($("#st2"), { w: 760, h: 400, label: "Keynesian LRAS", base: { d: -30 }, draw: (s) => kpic(s), steps: [
  { cap: "Deep recession: large spare capacity.", s: {} },
  { cap: "AD rises on the flat section: output grows with little or no rise in prices.", s: { d: -18 } },
  { cap: "Nearer capacity, bottlenecks appear: output and prices both rise.", s: { d: 16 } },
  { cap: "At full capacity, more AD only raises the price level.", s: { d: 56 } },
] });
scen($("#lab"), [
  ["Oil price falls", { s: -24 }, "Lower costs: <b>SRAS</b> shifts right. Capacity is largely unchanged."],
  ["Pound depreciates", { s: 22 }, "Imported inputs cost more: <b>SRAS</b> shifts left. (AD may also rise through net trade.)"],
  ["VAT rises", { s: 18 }, "Costs per unit rise: <b>SRAS</b> shifts left."],
  ["AI raises productivity", { l: 22, s: -35 }, "Potential output grows: <b>LRAS</b> shifts right, with SRAS."],
  ["Retirement wave", { l: -20, s: 32 }, "A smaller labour force lowers potential output: <b>LRAS</b> shifts left."],
  ["Confidence rises", { d: 22 }, "This is a demand change: <b>AD</b> shifts, AS does not."],
]);
Lib.slider($("#slK"), { id: "kad", label: "Aggregate demand ", min: -34, max: 60, step: 2, value: -20, fmt: (v) => (v > 0 ? "+" : "") + v, onInput: (d) => {
  $("#kSvg").innerHTML = kpic({ d });
  $("#kOut").innerHTML = d <= -26 ? "Spare capacity: more demand raises output, not prices." : d < 44 ? "Bottlenecks: more demand raises both output and prices." : "Full capacity: more demand raises only the price level.";
} });
/* ---------- practise ---------- */
Lib.classify($("#cl1"), { prompt: "Sort each change.", buckets: [{"label": "SRAS left"}, {"label": "SRAS right"}, {"label": "LRAS right"}, {"label": "LRAS left"}], items: [{"text": "Gas prices double", "b": 0}, {"text": "The currency depreciates sharply", "b": 0}, {"text": "VAT is raised", "b": 0}, {"text": "World food prices fall", "b": 1}, {"text": "A tax on business energy is scrapped", "b": 1}, {"text": "Better school results feed into the workforce", "b": 2}, {"text": "A breakthrough in robotics", "b": 2}, {"text": "Net migration of skilled workers", "b": 2}, {"text": "A war destroys factories and roads", "b": 3}, {"text": "Many older workers leave the labour force", "b": 3}] });
Lib.classify($("#cl2"), { prompt: "Which view does each statement fit best?", buckets: [{"label": "Classical"}, {"label": "Keynesian"}], items: [{"text": "LRAS is vertical", "b": 0}, {"text": "Wages adjust and markets clear in the long run", "b": 0}, {"text": "Higher AD mainly raises prices in the long run", "b": 0}, {"text": "The economy can stay in recession for years", "b": 1}, {"text": "Wages may be sticky downwards", "b": 1}, {"text": "With spare capacity, AD can rise without much inflation", "b": 1}] });
Lib.match($("#m1"), { prompt: "Match each term to its meaning.", pairs: [["SRAS", "Output firms supply while factor prices are fixed"], ["LRAS", "The economy's productive potential"], ["Productivity", "Output per unit of input"], ["Supply-side shock", "A sudden change in costs or capacity"], ["Bottleneck", "A shortage of some input as capacity is approached"], ["Human capital", "Skills and knowledge of workers"]] });
Lib.order($("#o1"), { prompt: "Order the chain of reasoning.", items: ["The exchange rate falls", "Imported raw materials cost more in home currency", "Firms' costs of production rise", "SRAS shifts left", "The price level rises and real output may fall", "Living standards may be squeezed"], done: "The same depreciation may also raise AD through net trade." });
Lib.calc($("#ca1"), { qs: [{"q": "Output is £2,400bn and 30 million people work. Calculate output per worker in £.", "a": 80000, "unit": "£", "sol": "2,400bn ÷ 30m = <b>£80,000</b>"}, {"q": "Productivity rises from £50 to £52 an hour. Calculate the percentage rise.", "a": 4, "unit": "%", "sol": "2 ÷ 50 × 100 = <b>4%</b>"}, {"q": "Wages rise 6% and productivity 2%. Approximate the change in unit labour costs.", "a": 4, "unit": "%", "sol": "6 − 2 = about <b>4%</b>"}, {"q": "Potential GDP rises from £2,000bn to £2,050bn. Calculate potential growth.", "a": 2.5, "unit": "%", "sol": "50 ÷ 2,000 × 100 = <b>2.5%</b>"}, {"q": "A firm's energy bill is 20% of costs and energy prices rise 30%. By what percentage do total costs rise, other things equal?", "a": 6, "unit": "%", "sol": "0.2 × 30 = <b>6%</b>"}] });
Lib.quiz($("#qz1"), { qs: [{"q": "SRAS is most likely to shift left when:", "opts": ["Energy prices rise", "Technology improves", "AD falls", "The currency appreciates"], "a": 0, "why": "Costs rise."}, {"q": "The classical LRAS curve is:", "opts": ["Horizontal", "Vertical", "Downward sloping", "U-shaped"], "a": 1, "why": "Output is at full employment."}, {"q": "Which shifts LRAS right?", "opts": ["A fall in the price level", "Better education and skills", "A rise in consumer spending", "A one-week strike"], "a": 1, "why": "It raises productive potential."}, {"q": "On the flat part of a Keynesian LRAS, more AD:", "opts": ["Raises only prices", "Raises output with little inflation", "Lowers output", "Shifts LRAS"], "a": 1, "why": "There is spare capacity."}, {"q": "A change in the price level:", "opts": ["Shifts SRAS", "Moves along SRAS", "Shifts LRAS", "Shifts AD"], "a": 1, "why": "It is a movement along."}, {"q": "An appreciation is likely to shift SRAS:", "opts": ["Left", "Right", "Not at all", "Vertically upward"], "a": 1, "why": "Imported inputs become cheaper."}, {"q": "Competition policy may raise LRAS by:", "opts": ["Raising prices", "Encouraging efficiency and innovation", "Cutting the labour force", "Raising tariffs"], "a": 1, "why": "Rivalry rewards efficiency."}] });
Lib.cards($("#fc1"), { cards: [["Aggregate supply", "Total output firms are willing and able to produce at each price level."], ["Short-run AS", "Supply while factor prices are unchanged."], ["Long-run AS", "Productive potential of the economy."], ["Classical LRAS", "Vertical at full employment output."], ["Keynesian LRAS", "Flat, then rising, then vertical."], ["Productivity", "Output per unit of input."], ["Demographic change", "Changes in the size and age structure of the population."], ["Stagflation", "Weak output with high inflation."], ["Spare capacity", "Unused resources."]] });
