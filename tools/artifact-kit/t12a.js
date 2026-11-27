const PD = Plot({ xmax: 120, ymax: 120, xl: "Quantity", yl: "Price (£)" });
const dem = (a, cls = "c1", extra) => PD.curve((q) => a - q, cls, 0, 120, extra);
const mark = (q, p, name, op = 1) => `<g opacity="${op}">` + PD.guide(q, p) + PD.dot(q, p) + SV.text(PD.X(q) + 10, PD.Y(p) - 8, name, "lbl bd") + "</g>";

$("#dStatic").innerHTML = PD.axes() + dem(90) + dem(115, "c3") + mark(30, 60, "A") + mark(55, 35, "B") + PD.label(86, 6, "D1") + PD.label(108, 12, "D2", "lbl bd t3");

/* ---------- watch: movement vs shift ---------- */
function stADraw(s) {
  const p = s.p, q = 90 - p;
  return PD.axes() + dem(90) + PD.label(86, 6, "D1")
    + `<g opacity="${s.up}">` + dem(115, "c3") + PD.label(108, 12, "D2", "lbl bd t3") + "</g>"
    + `<g opacity="${s.down}">` + dem(65, "c2") + PD.label(60, 9, "D3", "lbl bd t2") + "</g>"
    + mark(q, p, "") + PD.ty(Math.round(p), "£" + Math.round(p)) + PD.tx(q, Math.round(q))
    + `<g opacity="${s.up}">` + mark(115 - p, p, "more at the same price") + "</g>"
    + `<g opacity="${s.down}">` + mark(65 - p, p, "") + "</g>";
}
Lib.stepper($("#stA"), { w: 760, h: 400, label: "Movement along and shifts of demand", base: { p: 60, up: 0, down: 0 }, draw: stADraw, steps: [
  { cap: "At £60 consumers demand <b>30 units</b> on demand curve D1.", s: {} },
  { cap: "The price falls to £35. Quantity demanded rises to 55: an <b>extension</b> along the same curve.", s: { p: 35 } },
  { cap: "The price rises to £70. Quantity demanded falls to 20: a <b>contraction</b>.", s: { p: 70 } },
  { cap: "Now income rises (normal good). More is demanded <b>at every price</b>: demand shifts right to D2.", s: { p: 60, up: 1 } },
  { cap: "A cheaper substitute appears. Less is demanded at every price: demand shifts left to D3.", s: { p: 60, down: 1 } },
] });

/* ---------- watch: PED along a straight line ---------- */
function stBDraw(s) {
  const p = s.p, q = 100 - p, e = p / q;
  const kind = e > 1.05 ? "elastic" : e < 0.95 ? "inelastic" : "unitary";
  return PD.axes() + PD.rect(0, 0, q, p, e > 1.05 ? "f1" : e < 0.95 ? "f4" : "f3") + dem(100) + mark(q, p, `PED ≈ −${Lib.fmtN(e)} (${kind})`)
    + PD.ty(Math.round(p), "£" + Math.round(p)) + PD.tx(q, Math.round(q))
    + SV.text(PD.X(62), PD.Y(108), `Total revenue = £${(Math.round(p) * Math.round(q)).toLocaleString("en-GB")}`, "lbl bd t1");
}
Lib.stepper($("#stB"), { w: 760, h: 400, label: "Price elasticity and total revenue", base: { p: 80 }, draw: stBDraw, steps: [
  { cap: "High on the curve demand is <b>price elastic</b>. The shaded rectangle is total revenue.", s: { p: 80 } },
  { cap: "Cutting price while demand is elastic <b>raises</b> total revenue.", s: { p: 65 } },
  { cap: "At the midpoint PED is <b>−1</b> and total revenue is at its <b>maximum</b>.", s: { p: 50 } },
  { cap: "Cut price further and demand is <b>inelastic</b>: total revenue now <b>falls</b>.", s: { p: 35 } },
  { cap: "The slope never changed, but PED did. <b>Slope is not the same as elasticity.</b>", s: { p: 20 } },
] });

/* ---------- explore: price change lab ---------- */
const LAB = { e: 1.5, p: 60 };
function pedLab() {
  const q = 50 - LAB.e * (LAB.p - 50), tr = LAB.p * q, d = tr - 2500;
  $("#pedSvg").innerHTML = PD.axes() + PD.rect(0, 0, 50, 50, "f1") + PD.rect(0, 0, q, LAB.p, "f4")
    + PD.curve((x) => 50 - (x - 50) / LAB.e, "c1") + mark(50, 50, "start") + mark(q, LAB.p, "new");
  const size = LAB.e > 1 ? "elastic" : LAB.e < 1 ? "inelastic" : "unitary elastic";
  $("#pedOut").innerHTML = `PED = <b>−${Lib.fmtN(LAB.e)}</b> (${size}) for a change from £50. Quantity: <b>${Lib.fmtN(q, 1)}</b>. Total revenue: £2,500 → <b>£${Math.round(tr).toLocaleString("en-GB")}</b>, `
    + (Math.abs(d) < 1 ? "no change." : `${d > 0 ? "up" : "down"} £${Math.abs(Math.round(d)).toLocaleString("en-GB")}.`);
}
Lib.slider($("#slPed"), { id: "ped", label: "Size of PED ", min: 0.2, max: 2.5, step: 0.1, value: 1.5, fmt: (v) => "−" + v.toFixed(1), onInput: (v) => { LAB.e = v; pedLab(); } });
Lib.slider($("#slPrice"), { id: "price", label: "New price ", min: 35, max: 65, value: 60, fmt: (v) => "£" + v, onInput: (v) => { LAB.p = v; pedLab(); } });

/* ---------- explore: YED and XED ---------- */
const Y = { e: 1.5, c: 4 }, C = { e: 0.8, c: 10 };
const signed = (v) => (v > 0 ? "+" : v < 0 ? "−" : "") + Lib.fmtN(Math.abs(v), 1);
function yedOut() {
  const type = Y.e < 0 ? "an inferior good" : Y.e === 0 ? "unaffected by income" : Y.e <= 1 ? "a normal good, income inelastic" : "a normal good, income elastic (luxury)";
  $("#yedOut").innerHTML = `Demand changes by <b>${signed(Y.e * Y.c)}%</b>. This is ${type}.`;
}
function xedOut() {
  const type = C.e < 0 ? "complements" : C.e === 0 ? "unrelated" : "substitutes";
  $("#xedOut").innerHTML = `Demand for A changes by <b>${signed(C.e * C.c)}%</b>. A and B are <b>${type}</b>.`;
}
Lib.slider($("#slYed"), { id: "yed", label: "YED ", min: -2, max: 3, step: 0.1, value: 1.5, fmt: signed, onInput: (v) => { Y.e = v; yedOut(); } });
Lib.slider($("#slInc"), { id: "inc", label: "Change in real income ", min: -10, max: 10, value: 4, fmt: (v) => signed(v) + "%", onInput: (v) => { Y.c = v; yedOut(); } });
Lib.slider($("#slXed"), { id: "xed", label: "XED ", min: -2, max: 2, step: 0.1, value: 0.8, fmt: signed, onInput: (v) => { C.e = v; xedOut(); } });
Lib.slider($("#slPb"), { id: "pb", label: "Change in price of good B ", min: -20, max: 20, value: 10, fmt: (v) => signed(v) + "%", onInput: (v) => { C.c = v; xedOut(); } });

/* ---------- practise ---------- */
Lib.classify($("#cl1"), { prompt: "What is the likely effect on the demand for tea?", buckets: [{ label: "Movement along" }, { label: "Shift right" }, { label: "Shift left" }], items: [
  { text: "The price of tea falls", b: 0 }, { text: "Tea becomes dearer after a poor harvest", b: 0 },
  { text: "Coffee prices rise sharply", b: 1 }, { text: "A health report praises tea drinking", b: 1 }, { text: "Milk becomes much cheaper", b: 1 },
  { text: "A fashionable new energy drink wins over young buyers", b: 2 }, { text: "Coffee becomes cheaper", b: 2 },
] });
Lib.classify($("#cl2"), { prompt: "Sort each value.", buckets: [{ label: "Price inelastic" }, { label: "Price elastic" }, { label: "Inferior good" }, { label: "Luxury good" }, { label: "Complements" }, { label: "Substitutes" }], items: [
  { text: "PED = −0.2", b: 0 }, { text: "PED = −0.7", b: 0 }, { text: "PED = −1.8", b: 1 }, { text: "PED = −4", b: 1 },
  { text: "YED = −0.6", b: 2 }, { text: "YED = +2.3", b: 3 }, { text: "XED = −1.1", b: 4 }, { text: "XED = +0.9", b: 5 },
] });
Lib.match($("#m1"), { prompt: "Match each term to its meaning.", pairs: [
  ["Effective demand", "A want backed by the ability to pay"],
  ["Marginal utility", "Extra satisfaction from one more unit"],
  ["Contraction", "Fall in quantity demanded caused by a price rise"],
  ["Substitutes", "Goods that can be used instead of each other"],
  ["Complements", "Goods consumed together"],
  ["Inferior good", "Demand falls as income rises"],
] });
Lib.order($("#o1"), { prompt: "Order the chain of reasoning.", items: [
  "A consumer buys and consumes more units of a good",
  "Each extra unit adds less satisfaction than the one before",
  "The consumer is willing to pay less for each extra unit",
  "More will be bought only if the price is lower",
  "The demand curve slopes downwards",
], done: "A full chain from utility to the demand curve." });
Lib.calc($("#ca1"), { qs: [
  { q: "Price rises from £20 to £22 and quantity demanded falls from 500 to 425. Calculate PED.", a: -1.5, hint: "Find both % changes first. Keep the sign.", sol: "%ΔQ = −75 ÷ 500 = −15%. %ΔP = 2 ÷ 20 = 10%. PED = −15 ÷ 10 = <b>−1.5</b>" },
  { q: "In the same market, what is the change in total revenue? Use a minus sign for a fall.", a: -650, unit: "£", sol: "£20 × 500 = £10,000. £22 × 425 = £9,350. Change = <b>−£650</b>" },
  { q: "Real incomes rise by 5% and demand for restaurant meals rises by 12%. Calculate YED.", a: 2.4, sol: "12 ÷ 5 = <b>+2.4</b>" },
  { q: "The price of good B rises by 8% and demand for good A falls by 6%. Calculate XED.", a: -0.75, sol: "−6 ÷ 8 = <b>−0.75</b> (complements)" },
  { q: "PED is −0.4. By what percentage will quantity demanded change if price rises by 15%? Include the sign.", a: -6, unit: "%", sol: "−0.4 × 15 = <b>−6%</b>" },
] });
Lib.quiz($("#qz1"), { qs: [
  { q: "Which causes a movement along the demand curve for bread?", opts: ["Higher incomes", "A change in the price of bread", "A change in tastes", "Cheaper butter"], a: 1, why: "Only the good's own price moves along the curve." },
  { q: "Demand for a good with PED of −0.3 is:", opts: ["Perfectly elastic", "Relatively elastic", "Relatively inelastic", "Unitary"], a: 2, why: "The size is between 0 and 1." },
  { q: "A firm facing elastic demand wants more revenue. It should consider:", opts: ["Raising price", "Cutting price", "Keeping price fixed", "Cutting output only"], a: 1, why: "A price cut raises quantity proportionately more." },
  { q: "A negative YED shows:", opts: ["A luxury", "A necessity", "An inferior good", "A complement"], a: 2, why: "Demand falls as income rises." },
  { q: "Two goods with XED of +2 are:", opts: ["Close substitutes", "Weak complements", "Unrelated", "Strong complements"], a: 0, why: "Positive and well above zero." },
  { q: "Marginal utility is:", opts: ["Total satisfaction", "Extra satisfaction from one more unit", "Price divided by quantity", "Revenue from one more unit"], a: 1, why: "It is the change in total utility." },
  { q: "Which is likely to make demand more price elastic?", opts: ["Fewer substitutes", "Strong habit", "A longer time period", "A tiny share of income"], a: 2, why: "Buyers have more time to find alternatives." },
  { q: "Rational consumers are assumed to aim to:", opts: ["Maximise profit", "Maximise utility", "Minimise saving", "Maximise revenue"], a: 1, why: "Firms maximise profit; consumers utility." },
  { q: "At the midpoint of a straight-line demand curve:", opts: ["PED is zero", "PED is −1 and revenue is maximised", "Demand is perfectly elastic", "Revenue is zero"], a: 1, why: "Elastic above, inelastic below." },
] });
Lib.cards($("#fc1"), { cards: [
  ["Demand", "The quantity consumers are willing and able to buy at each price in a period."],
  ["Utility", "The satisfaction gained from consumption."],
  ["Diminishing marginal utility", "Each extra unit consumed tends to add less satisfaction."],
  ["Extension", "A rise in quantity demanded caused by a fall in price."],
  ["Contraction", "A fall in quantity demanded caused by a rise in price."],
  ["Conditions of demand", "Factors other than own price that shift the demand curve."],
  ["Income effect", "A price fall raises real purchasing power."],
  ["Substitution effect", "A price fall makes the good cheaper relative to others."],
  ["PED", "% change in quantity demanded ÷ % change in price."],
  ["YED", "% change in quantity demanded ÷ % change in real income."],
  ["XED", "% change in quantity demanded of A ÷ % change in price of B."],
  ["Price inelastic", "Quantity responds proportionately less than price."],
  ["Price elastic", "Quantity responds proportionately more than price."],
  ["Unitary elastic", "Quantity and price change by the same proportion."],
  ["Normal good", "Demand rises as income rises."],
  ["Inferior good", "Demand falls as income rises."],
  ["Luxury", "A normal good with YED above +1."],
  ["Total revenue", "Price × quantity sold."],
] });
