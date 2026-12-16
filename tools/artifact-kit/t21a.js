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

function bars(list, H = 320) {
  let o = SV.line(40, H - 40, 740, H - 40, "c1");
  const max = Math.max(...list.map((x) => x[1]));
  list.forEach(([name, v, label, cls], i) => { const w = 700 / list.length, x = 40 + i * w + w * 0.2, h = Math.max(1, (H - 90) * v / max);
    o += SV.rect(x, H - 40 - h, w * 0.6, h, cls) + SV.text(x + w * 0.3, H - 48 - h, label, "lbl bd", { "text-anchor": "middle" }) + SV.text(x + w * 0.3, H - 18, name, "sm", { "text-anchor": "middle" }); });
  return o;
}
$("#barStatic").innerHTML = bars([["Country A: GDP per head", 40000, "£40,000", "f1"], ["A: gain from 2% growth", 800, "+£800", "f1"], ["Country B: GDP per head", 5000, "£5,000", "f4"], ["B: gain from 6% growth", 300, "+£300", "f4"]]);
Lib.stepper($("#st1"), { w: 760, h: 320, label: "Removing inflation", base: { r: 1060 }, draw: (s) => bars([["Year 1", 1000, "£1,000bn", "f1"], ["Year 2", s.r, "£" + Math.round(s.r).toLocaleString("en-GB") + "bn", "f4"]]), steps: [
  { cap: "Nominal GDP rose from £1,000bn to £1,060bn: up 6%.", s: {} },
  { cap: "But prices rose 4%: the price index went from 100 to 104.", s: {} },
  { cap: "Real GDP = 1,060 ÷ 104 × 100 = £1,019bn: real growth of about 1.9%.", s: { r: 1019 } },
] });
Lib.stepper($("#st2"), { w: 760, h: 320, label: "Per capita", base: { v: 100 }, draw: (s) => bars([["Real GDP (index)", 103, "103", "f1"], ["Population (index)", 104, "104", "f4"], ["GDP per head (index)", s.v, Lib.fmtN(s.v, 1), "f3"]]), steps: [
  { cap: "In the base year each index is 100.", s: {} },
  { cap: "Real GDP rises 3% while population rises 4%.", s: {} },
  { cap: "GDP per head = 103 ÷ 104 × 100 = 99.0. The economy grew but output per person fell.", s: { v: 99 } },
] });
const G = { n: 2100, p: 103, pop: 66.5 };
function g() { const real = G.n / G.p * 100, gr = (real / 2000 - 1) * 100, pc = real * 1000 / G.pop, grpc = (pc / (2000000 / 66) - 1) * 100;
  $("#gOut").innerHTML = `Real GDP <b>£${Lib.fmtN(real, 0)}bn</b> (growth ${Lib.fmtN(gr, 1)}%). Real GDP per head <b>£${Math.round(pc).toLocaleString("en-GB")}</b> (growth ${Lib.fmtN(grpc, 1)}%).`; }
[["#slN", "n", "Year 2 nominal GDP ", 1950, 2200, 10, (v) => "£" + v + "bn"], ["#slP", "p", "Price index ", 98, 110, 0.5, (v) => v.toFixed(1)], ["#slPop", "pop", "Population ", 65, 68, 0.1, (v) => v.toFixed(1) + "m"]]
  .forEach(([el, k, label, min, max, step, fmt]) => Lib.slider($(el), { id: "g" + k, label, min, max, step, value: G[k], fmt, onInput: (v) => { G[k] = v; g(); } }));
const Q = { y: 8000, l: 40 };
function q() { $("#pOut").innerHTML = `At market exchange rates income per head is $${Q.y.toLocaleString("en-GB")}. With prices at ${Q.l}% of the US level, it is about <b>$${Math.round(Q.y * 100 / Q.l).toLocaleString("en-GB")}</b> at PPP.`; }
[["#slY", "y", "GDP per head at market exchange rates ", 1000, 30000, 500, (v) => "$" + v.toLocaleString("en-GB")], ["#slL", "l", "Local price level (US = 100) ", 20, 120, 5, (v) => v]]
  .forEach(([el, k, label, min, max, step, fmt]) => Lib.slider($(el), { id: "q" + k, label, min, max, step, value: Q[k], fmt, onInput: (v) => { Q[k] = v; q(); } }));
/* ---------- practise ---------- */
Lib.classify($("#cl1"), { prompt: "Sort each activity.", buckets: [{"label": "Counted"}, {"label": "Not counted"}], items: [{"text": "A haircut paid for at a salon", "b": 0}, {"text": "A Japanese-owned car plant's output in England", "b": 0}, {"text": "A new office block being built", "b": 0}, {"text": "A parent caring for their own child", "b": 1}, {"text": "Unrecorded cash-in-hand decorating", "b": 1}, {"text": "A state pension payment", "b": 1}, {"text": "Growing vegetables to eat at home", "b": 1}] });
Lib.classify($("#cl2"), { prompt: "Does each change suggest GDP overstates or understates the improvement?", buckets: [{"label": "GDP overstates it"}, {"label": "GDP understates it"}], items: [{"text": "Output rises but air quality worsens badly", "b": 0}, {"text": "Average income rises only because the richest gain", "b": 0}, {"text": "People work much longer hours to produce more", "b": 0}, {"text": "Phones improve greatly while their price falls", "b": 1}, {"text": "Free online services replace paid ones", "b": 1}, {"text": "Working hours fall while output is unchanged", "b": 1}] });
Lib.match($("#m1"), { prompt: "Match each term to its meaning.", pairs: [["Real GDP", "Output adjusted for inflation"], ["GDP per capita", "GDP divided by population"], ["GNI", "GDP plus net primary income from abroad"], ["Volume", "Quantity of output"], ["PPP", "Exchange rate that equalises purchasing power"], ["Easterlin paradox", "Average happiness may not rise with national income over time"]] });
Lib.order($("#o1"), { prompt: "Order the chain of reasoning.", items: ["Prices of many services are low in a lower-income country", "A dollar converted at the market rate buys more there", "Market exchange rates understate what incomes can buy", "PPP rates adjust for the price difference", "Measured GDP per head rises relative to richer countries", "The comparison of living standards is likely to be fairer"], done: "PPP still says nothing about distribution or wellbeing." });
Lib.calc($("#ca1"), { qs: [{"q": "Real GDP rises from £2,200bn to £2,244bn. Calculate the growth rate.", "a": 2, "unit": "%", "sol": "44 ÷ 2,200 × 100 = <b>2%</b>"}, {"q": "Nominal GDP is £630bn and the price index is 105. Calculate real GDP.", "a": 600, "unit": "£bn", "sol": "630 ÷ 105 × 100 = <b>£600bn</b>"}, {"q": "Real GDP is £2,400bn and population 60 million. Calculate real GDP per head.", "a": 40000, "unit": "£", "sol": "2,400bn ÷ 60m = <b>£40,000</b>"}, {"q": "GDP is £400bn, income received from abroad £30bn and income paid abroad £50bn. Calculate GNI.", "a": 380, "unit": "£bn", "sol": "400 + 30 − 50 = <b>£380bn</b>"}, {"q": "Nominal GDP grows 7% and inflation is 5%. Approximate real growth.", "a": 2, "unit": "%", "sol": "7 − 5 = about <b>2%</b>"}] });
Lib.quiz($("#qz1"), { qs: [{"q": "Real GDP differs from nominal GDP because it:", "opts": ["Divides by population", "Removes price changes", "Adds income from abroad", "Excludes services"], "a": 1, "why": "It holds prices constant."}, {"q": "Growth falls from 4% to 2%. Real GDP is:", "opts": ["Falling", "Rising more slowly", "Unchanged", "Negative"], "a": 1, "why": "The rate is still positive."}, {"q": "GNI includes:", "opts": ["Net primary income from abroad", "Only exports", "Unpaid work", "Pollution costs"], "a": 0, "why": "Income of residents."}, {"q": "PPP figures adjust for:", "opts": ["Population", "Differences in price levels", "Inequality", "Leisure"], "a": 1, "why": "They compare purchasing power."}, {"q": "Which is a limitation of GDP?", "opts": ["It ignores the informal economy", "It is measured in money", "It includes services", "It is published often"], "a": 0, "why": "Unrecorded output is missed."}, {"q": "The ONS wellbeing survey asks about:", "opts": ["Life satisfaction", "Exchange rates", "Company profits", "Imports"], "a": 0, "why": "Subjective wellbeing."}, {"q": "If population grows faster than real GDP:", "opts": ["GDP per head rises", "GDP per head falls", "GDP falls", "Prices fall"], "a": 1, "why": "Output is shared among more people."}] });
Lib.cards($("#fc1"), { cards: [["GDP", "Value of output produced within a country in a period."], ["Economic growth", "A rise in real GDP."], ["Nominal GDP", "GDP at current prices."], ["Real GDP", "GDP with inflation removed."], ["Per capita", "Per person."], ["Value", "Price multiplied by quantity."], ["Volume", "Quantity of goods and services."], ["GNI", "GDP plus net primary income from abroad."], ["PPP", "Rate of exchange that equalises purchasing power."], ["Informal economy", "Activity that is not recorded or taxed."], ["National wellbeing", "Measure of how people's lives are going, beyond income."]] });
