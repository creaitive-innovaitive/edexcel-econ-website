/* ---------- AD/AS ---------- */
const PA = Plot({ xmax: 110, ymax: 110, xl: "Real GDP", yl: "Price level" });
const SRAS = (x) => 10 + 0.8 * x, AD = (s) => (x) => 90 + s - 0.8 * x;
function adPic(shift) {
  const y = (80 + shift) / 1.6, p = SRAS(y);
  let o = PA.axes() + PA.curve(SRAS, "c3") + PA.label(96, SRAS(96) + 7, "SRAS", "lbl bd t3", "end")
    + PA.curve(AD(0), "c1") + PA.label(96, AD(0)(96) + 7, "AD1", "lbl bd t1") + PA.guide(50, 50) + PA.dot(50, 50) + PA.tx(50, "Y1") + PA.ty(50, "P1");
  if (Math.abs(shift) > 3) o += PA.curve(AD(shift), "c4") + PA.label(shift > 0 ? 36 : 12, shift > 0 ? AD(shift)(36) + 6 : AD(shift)(12) - 7, "AD2", "lbl bd t4") + PA.guide(y, p) + PA.dot(y, p, "dot4") + PA.tx(y, "Y2") + PA.ty(p, "P2");
  return o;
}
$("#adStatic").innerHTML = adPic(-28);

/* ---------- component bars around a zero line ---------- */
const NAMES = ["Goods", "Services", "Primary income", "Secondary income", "Current account"];
function bars(v, show = 5, H = 320) {
  const zero = H / 2, k = (H / 2 - 40) / 200, total = v[0] + v[1] + v[2] + v[3], all = [...v, total];
  let o = SV.line(40, zero, 740, zero, "c1") + SV.text(14, zero + 4, "0", "sm");
  all.forEach((n, i) => {
    if (i >= show) return;
    const x = 66 + i * 138, h = Math.max(1, Math.min(Math.abs(n), 200) * k), up = n >= 0;
    o += SV.rect(x, up ? zero - h : zero, 92, h, i === 4 ? "f4" : up ? "f3" : "f2")
      + SV.text(x + 46, up ? zero - h - 8 : zero + h + 18, (n > 0 ? "+" : n < 0 ? "−" : "") + "£" + Math.abs(Math.round(n)) + "bn", "lbl bd", { "text-anchor": "middle" })
      + SV.text(x + 46, H - 8, NAMES[i], "sm", { "text-anchor": "middle" });
  });
  return o;
}

/* ---------- watch ---------- */
const V = [-180, 150, -30, -20];
Lib.stepper($("#stA"), { w: 760, h: 320, label: "Building a current account balance", base: { n: 1 }, draw: (s) => bars(V, Math.round(s.n)), steps: [
  { cap: "Start with <b>goods</b>: imports exceed exports by £180bn.", s: {} },
  { cap: "<b>Services</b> earn a £150bn surplus. The balance of trade is −£30bn.", s: { n: 2 } },
  { cap: "<b>Primary income</b>: more interest, profits and dividends flow out than in.", s: { n: 3 } },
  { cap: "<b>Secondary income</b>: net transfers such as aid and money sent abroad.", s: { n: 4 } },
  { cap: "Add all four: a <b>current account deficit</b> of £80bn.", s: { n: 5 } },
] });
function boomPic(s) {
  const imports = 100 + 0.8 * s;
  return adPic(s) + SV.text(380, 22, `Imports £${Math.round(imports)}bn · Exports £100bn · Trade balance ${imports > 100.5 ? "−£" + Math.round(imports - 100) + "bn" : "£0"}`, "lbl bd", { "text-anchor": "middle" });
}
Lib.stepper($("#stB"), { w: 760, h: 400, label: "A consumer boom", base: { s: 0 }, draw: (s) => boomPic(s.s), steps: [
  { cap: "Trade is balanced to begin with.", s: {} },
  { cap: "Confidence and borrowing rise. Consumption grows and AD shifts right.", s: { s: 14 } },
  { cap: "Real output rises to Y2, and part of the extra spending goes on <b>imports</b>.", s: { s: 24 } },
  { cap: "With exports unchanged, the trade balance moves into <b>deficit</b>. Inflation pressure also rises.", s: { s: 32 } },
] });

/* ---------- explore: builder ---------- */
const CA = [-180, 150, -30, -20];
function caLab() {
  const trade = CA[0] + CA[1], bal = trade + CA[2] + CA[3], gbp = (v) => (v < 0 ? "−£" : "£") + Math.abs(v) + "bn";
  $("#caSvg").innerHTML = bars(CA);
  $("#caOut").innerHTML = `Trade balance <b>${gbp(trade)}</b>. Current account <b>${gbp(bal)}</b>, which is <b>${Lib.fmtN(Math.abs(bal) / 20, 1)}%</b> of GDP: ${bal < 0 ? "a deficit" : bal > 0 ? "a surplus" : "in balance"}.`;
}
const sl = [["#slG", "Goods ", -200, 200], ["#slS", "Services ", -100, 200], ["#slP", "Primary income ", -100, 100], ["#slT", "Secondary income ", -50, 50]]
  .map(([el, label, min, max], i) => Lib.slider($(el), { id: "ca" + i, label, min, max, step: 5, value: CA[i], fmt: (v) => (v < 0 ? "−£" : "£") + Math.abs(v) + "bn", onInput: (v) => { CA[i] = v; $("#caSvg").childElementCount && caLab(); } }));
[["Services exporter", -180, 150, -30, -20], ["Manufacturing exporter", 180, -40, 40, -10], ["Oil price spike (importer)", -200, 130, -40, -20], ["Aid-receiving economy", -90, -10, -15, 40]].forEach(([t, ...v]) => {
  const b = document.createElement("button"); b.className = "b"; b.type = "button"; b.textContent = t;
  b.onclick = () => { v.forEach((x, i) => sl[i].set(x)); caLab(); }; $("#scen").appendChild(b);
});
caLab();

/* ---------- explore: income and imports ---------- */
const IM = { y: 40, m: 0.3, x: 0 };
function imLab() {
  const dm = IM.y * IM.m, net = IM.x - dm;
  $("#mOut").innerHTML = `Imports rise by <b>£${Lib.fmtN(dm, 1)}bn</b> and exports by £${IM.x}bn. Trade balance ${net < 0 ? "<b>worsens</b> by" : net > 0 ? "<b>improves</b> by" : "changes by"} <b>£${Lib.fmtN(Math.abs(net), 1)}bn</b>.`;
}
[["#slY", "y", "Rise in national income ", 0, 100, 5, (v) => "£" + v + "bn"], ["#slM", "m", "Marginal propensity to import ", 0, 0.6, 0.05, (v) => v.toFixed(2)], ["#slX", "x", "Rise in exports ", 0, 40, 2, (v) => "£" + v + "bn"]]
  .forEach(([el, k, label, min, max, step, fmt]) => Lib.slider($(el), { id: "im" + k, label, min, max, step, value: IM[k], fmt, onInput: (v) => { IM[k] = v; imLab(); } }));

/* ---------- practise ---------- */
Lib.classify($("#cl1"), { prompt: "Sort each flow.", buckets: [{ label: "Goods" }, { label: "Services" }, { label: "Primary income" }, { label: "Secondary income" }], items: [
  { text: "Crude oil bought from Norway", b: 0 }, { text: "Scotch whisky sold to Japan", b: 0 }, { text: "Medicines sold to the USA", b: 0 },
  { text: "A London insurer covering a ship owned abroad", b: 1 }, { text: "A French tourist's hotel bill in Edinburgh", b: 1 }, { text: "Software consultancy sold to a German firm", b: 1 },
  { text: "Interest paid to overseas holders of UK bonds", b: 2 }, { text: "Profits sent home from a UK firm's factory abroad", b: 2 },
  { text: "Money a worker sends to family abroad", b: 3 }, { text: "Government aid for disaster relief overseas", b: 3 },
] });
Lib.classify($("#cl2"), { prompt: "Which way does the money go?", buckets: [{ label: "Credit (into the UK)" }, { label: "Debit (out of the UK)" }], items: [
  { text: "A Chinese student pays fees to a UK university", b: 0 }, { text: "A UK pension fund receives US dividends", b: 0 }, { text: "An Indian airline buys UK-made engines", b: 0 }, { text: "A US visitor buys theatre tickets in London", b: 0 },
  { text: "A UK shop imports clothes from Bangladesh", b: 1 }, { text: "A UK family holidays in Greece", b: 1 }, { text: "A foreign owner of a UK water firm takes a dividend", b: 1 }, { text: "The UK government gives overseas aid", b: 1 },
] });
Lib.match($("#m1"), { prompt: "Match each term to its meaning.", pairs: [
  ["Balance of trade", "Exports minus imports of goods and services"],
  ["Current account deficit", "Current account debits exceed credits"],
  ["Primary income", "Wages, interest, profits and dividends across borders"],
  ["Secondary income", "Transfers with nothing given in return"],
  ["Marginal propensity to import", "Share of extra income spent on imports"],
  ["Financial account", "Records flows of investment and lending"],
] });
Lib.order($("#o1"), { prompt: "Order the chain of reasoning.", items: [
  "The exchange rate of the pound rises",
  "UK exports become dearer abroad and imports cheaper at home",
  "Export volumes may fall and import volumes rise",
  "Net exports fall, so the current account may worsen",
  "AD shifts left",
  "Growth may slow and unemployment may rise, while inflation eases",
], done: "The size of the effect depends on price elasticities and time." });
Lib.calc($("#ca1"), { qs: [
  { q: "Exports of goods and services are £800bn and imports £835bn. Calculate the balance of trade.", a: -35, unit: "£bn", sol: "800 − 835 = <b>−£35bn</b>" },
  { q: "Goods −£150bn, services +£120bn, primary income −£20bn, secondary income −£15bn. Calculate the current account balance.", a: -65, unit: "£bn", sol: "−150 + 120 − 20 − 15 = <b>−£65bn</b>" },
  { q: "A current account deficit is £60bn and GDP is £2,400bn. Calculate the deficit as a percentage of GDP.", a: 2.5, unit: "%", sol: "60 ÷ 2,400 × 100 = <b>2.5%</b>" },
  { q: "The current account is +£10bn, goods −£40bn, services +£65bn and secondary income −£5bn. Calculate net primary income.", a: -10, unit: "£bn", sol: "10 − (−40 + 65 − 5) = 10 − 20 = <b>−£10bn</b>" },
  { q: "National income rises by £50bn and the marginal propensity to import is 0.3. Calculate the rise in imports.", a: 15, unit: "£bn", sol: "0.3 × 50 = <b>£15bn</b>" },
] });
Lib.quiz($("#qz1"), { qs: [
  { q: "Which is part of the current account?", opts: ["A foreign firm buying a UK company", "Dividends received from abroad", "A loan from an overseas bank", "Buying foreign currency reserves"], a: 1, why: "Dividends are primary income." },
  { q: "A UK resident's holiday in Italy is a:", opts: ["UK export of services", "UK import of services", "Transfer", "Capital flow"], a: 1, why: "Money leaves the UK for a service." },
  { q: "The balance of trade excludes:", opts: ["Services", "Goods", "Primary and secondary income", "Exports"], a: 2, why: "It is exports minus imports of goods and services." },
  { q: "A consumer boom is likely to:", opts: ["Raise imports", "Cut imports", "Raise the trade surplus", "Leave AD unchanged"], a: 0, why: "Some extra income is spent abroad." },
  { q: "Higher relative inflation is likely to:", opts: ["Improve competitiveness", "Reduce export competitiveness", "Cut imports", "Raise net exports"], a: 1, why: "Home goods become relatively dearer." },
  { q: "A deficit is most worrying when it is:", opts: ["Small and temporary", "Large, persistent and financed by short-term borrowing", "Due to imports of machinery", "Matched by long-term investment"], a: 1, why: "It may be hard to sustain." },
  { q: "A surplus could reflect:", opts: ["Weak domestic demand", "A spending boom", "Uncompetitive exports", "High imports"], a: 0, why: "Low spending holds imports down." },
  { q: "A recession abroad is likely to affect a country by:", opts: ["Raising its exports", "Lowering its exports", "Raising its AD", "Having no effect"], a: 1, why: "Foreign incomes and imports fall." },
  { q: "For the world as a whole, current account surpluses and deficits should:", opts: ["All be positive", "Sum to zero", "Equal world GDP", "All be negative"], a: 1, why: "One country's credit is another's debit." },
] });
Lib.cards($("#fc1"), { cards: [
  ["Balance of payments", "A record of money flows between a country's residents and the rest of the world."],
  ["Current account", "Trade in goods and services, primary income and secondary income."],
  ["Trade in goods", "Exports and imports of physical products."],
  ["Trade in services", "Exports and imports such as finance, tourism and education."],
  ["Primary income", "Cross-border wages, interest, profits and dividends."],
  ["Secondary income", "Transfers such as aid and money sent home."],
  ["Current account deficit", "Debits exceed credits."],
  ["Current account surplus", "Credits exceed debits."],
  ["Net exports", "X − M, a component of aggregate demand."],
  ["Competitiveness", "Ability to sell goods and services at home and abroad."],
  ["Cyclical deficit", "A deficit linked to the stage of the economic cycle."],
  ["Structural deficit", "A deficit from long-run weaknesses such as low productivity."],
  ["Interconnectedness", "Economies affect one another through trade and supply chains."],
] });
