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

$("#adStatic").innerHTML = adas({ d: 26, L: 0 });
Lib.stepper($("#st1"), { w: 760, h: 400, label: "Shifts in AD", base: { d: 0 }, draw: (s) => adas({ d: s.d, L: 0 }), steps: [
  { cap: "One AD curve. A change in the price level alone moves us along it.", s: {} },
  { cap: "Income tax is cut: disposable income and consumption rise, so AD shifts <b>right</b>.", s: { d: 24 } },
  { cap: "Interest rates rise sharply: consumption and investment fall, so AD shifts <b>left</b>.", s: { d: -26 } },
] });
Lib.stepper($("#st2"), { w: 760, h: 400, label: "Fall in investment", base: { d: 0 }, draw: (s) => adas({ d: s.d, L: 0 }), steps: [
  { cap: "The economy is in equilibrium.", s: {} },
  { cap: "Business confidence collapses and firms postpone projects.", s: { d: -12 } },
  { cap: "Lower investment shifts AD left: real GDP and the price level are lower than before.", s: { d: -28 } },
] });
const V = { C: 1400, I: 350, G: 450, X: 700, M: 750 };
function sum() { const ad = V.C + V.I + V.G + V.X - V.M, f = (n) => Lib.fmtN(100 * n / ad, 1) + "%";
  $("#sumOut").innerHTML = `AD = <b>£${ad}bn</b>. C ${f(V.C)}, I ${f(V.I)}, G ${f(V.G)}, net trade £${V.X - V.M}bn (${f(V.X - V.M)}).`; }
[["C", "Consumption ", 1000, 1800], ["I", "Investment ", 200, 500], ["G", "Government spending ", 300, 600], ["X", "Exports ", 500, 900], ["M", "Imports ", 500, 1000]].forEach(([k, label, min, max]) =>
  Lib.slider($("#sl" + k), { id: "ad" + k, label, min, max, step: 10, value: V[k], fmt: (v) => "£" + v + "bn", onInput: (v) => { V[k] = v; sum(); } }));
scen($("#lab"), [
  ["House prices surge", { d: 24, L: 0 }, "Positive wealth effect: consumption may rise and AD shifts right."],
  ["Pound appreciates", { d: -22, L: 0 }, "Exports dearer and imports cheaper: net trade may fall and AD shifts left."],
  ["World recession", { d: -28, L: 0 }, "Demand for exports falls, and confidence and investment may follow."],
  ["Government builds rail", { d: 22, L: 0 }, "Government investment raises AD now and may raise AS later."],
  ["Saving ratio rises", { d: -20, L: 0 }, "Households spend a smaller share of income, so consumption may fall."],
]);
/* ---------- practise ---------- */
Lib.classify($("#cl1"), { prompt: "Sort each example.", buckets: [{"label": "Consumption"}, {"label": "Investment"}, {"label": "Government spending"}, {"label": "Exports"}, {"label": "Imports"}, {"label": "Not part of AD"}], items: [{"text": "A family buys a new sofa", "b": 0}, {"text": "A student pays for a haircut", "b": 0}, {"text": "A bakery buys a new oven", "b": 1}, {"text": "A water firm lays new pipes", "b": 1}, {"text": "Paying state school teachers", "b": 2}, {"text": "Buying medicines for public hospitals", "b": 2}, {"text": "A US firm buys British legal advice", "b": 3}, {"text": "A UK shop buys phones made in China", "b": 4}, {"text": "State pension payments", "b": 5}, {"text": "Buying second-hand shares", "b": 5}] });
Lib.classify($("#cl2"), { prompt: "What happens to AD?", buckets: [{"label": "AD shifts right"}, {"label": "AD shifts left"}, {"label": "Movement along AD"}], items: [{"text": "Interest rates are cut", "b": 0}, {"text": "Consumer confidence improves", "b": 0}, {"text": "A major trading partner booms", "b": 0}, {"text": "Income tax rises", "b": 1}, {"text": "Banks restrict lending", "b": 1}, {"text": "The exchange rate rises sharply", "b": 1}, {"text": "The price level rises because costs increase", "b": 2}, {"text": "The price level falls after oil gets cheaper", "b": 2}] });
Lib.match($("#m1"), { prompt: "Match each term to its meaning.", pairs: [["Disposable income", "Income after direct tax plus benefits"], ["Saving ratio", "Saving as a percentage of disposable income"], ["Net investment", "Gross investment minus depreciation"], ["Animal spirits", "Keynes's term for instinct and mood in decisions"], ["Wealth effect", "Spending changes because asset values change"], ["Accelerator", "Investment responds to the rate of change of output"]] });
Lib.order($("#o1"), { prompt: "Order the chain of reasoning.", items: ["The Bank of England cuts Bank Rate", "Borrowing becomes cheaper and saving less rewarding", "Consumption and investment are likely to rise", "AD shifts right", "Real output and employment may rise", "The price level may also rise"], done: "Effects can take well over a year to work through." });
Lib.calc($("#ca1"), { qs: [{"q": "C = £900bn, I = £200bn, G = £250bn, X = £300bn, M = £350bn. Calculate AD.", "a": 1300, "unit": "£bn", "sol": "900 + 200 + 250 + 300 − 350 = <b>£1,300bn</b>"}, {"q": "Using those figures, what percentage of AD is consumption? One decimal place.", "a": 69.2, "unit": "%", "sol": "900 ÷ 1,300 × 100 = <b>69.2%</b>"}, {"q": "Gross investment is £80bn and depreciation £55bn. Calculate net investment.", "a": 25, "unit": "£bn", "sol": "80 − 55 = <b>£25bn</b>"}, {"q": "Disposable income is £40,000 and £3,000 is saved. Calculate the saving ratio.", "a": 7.5, "unit": "%", "sol": "3,000 ÷ 40,000 × 100 = <b>7.5%</b>"}, {"q": "Disposable income rises by £500 and consumption rises by £400. Calculate the marginal propensity to consume.", "a": 0.8, "unit": "", "sol": "400 ÷ 500 = <b>0.8</b>"}] });
Lib.quiz($("#qz1"), { qs: [{"q": "Which is the largest part of UK AD?", "opts": ["Investment", "Consumption", "Government spending", "Net trade"], "a": 1, "why": "Household spending is about 60%."}, {"q": "A change in the price level causes:", "opts": ["A shift of AD", "A movement along AD", "A shift of LRAS", "No change"], "a": 1, "why": "Other factors shift the curve."}, {"q": "Which is excluded from G?", "opts": ["Nurses' pay", "State pensions", "Road repairs", "Army equipment"], "a": 1, "why": "Pensions are transfer payments."}, {"q": "A stronger pound is likely to:", "opts": ["Raise net exports", "Lower net exports", "Raise export volumes", "Shift AD right"], "a": 1, "why": "Exports become dearer."}, {"q": "Higher interest rates are likely to:", "opts": ["Raise investment", "Lower investment", "Raise consumption", "Lower saving"], "a": 1, "why": "Borrowing costs more."}, {"q": "Depreciation is:", "opts": ["A fall in the currency only", "Capital wearing out or becoming obsolete", "Negative saving", "A tax"], "a": 1, "why": "Here it means loss of capital value."}, {"q": "Rising house prices may:", "opts": ["Cut consumption", "Raise consumption", "Raise the saving ratio", "Cut confidence"], "a": 1, "why": "Owners feel wealthier."}] });
Lib.cards($("#fc1"), { cards: [["Aggregate demand", "Total planned spending on a country's output at each price level."], ["Consumption", "Household spending on goods and services."], ["Investment", "Spending on capital goods."], ["Gross investment", "Total investment before depreciation."], ["Net investment", "Gross investment minus depreciation."], ["Government expenditure", "Spending on public goods and services, excluding transfers."], ["Net trade", "Exports minus imports."], ["Disposable income", "Income after direct taxes and benefits."], ["Saving ratio", "Share of disposable income saved."], ["Protectionism", "Policies such as tariffs that restrict imports."]] });
