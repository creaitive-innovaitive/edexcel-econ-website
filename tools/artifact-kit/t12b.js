const PM = Plot({ xmax: 130, ymax: 130, xl: "Quantity", yl: "Price (£)" });
/* d and s are rightward-shift amounts in price units */
const dCurve = (d, cls = "c1", extra) => PM.curve((q) => 90 + d - 0.8 * q, cls, 0, 130, extra);
const sCurve = (s, cls = "c3", extra) => PM.curve((q) => 10 - s + 0.8 * q, cls, 0, 130, extra);
const eqm = (d, s) => { const q = (80 + d + s) / 1.6; return { q, p: 10 - s + 0.8 * q }; };
const qd = (p, d) => Math.max(0, (90 + d - p) / 0.8), qs = (p, s) => Math.max(0, (p - 10 + s) / 0.8);
const mark = (q, p, name, cls = "dot1", op = 1) => `<g opacity="${op}">` + PM.guide(q, p) + PM.dot(q, p, cls) + SV.text(PM.X(q) + 10, PM.Y(p) + 4, name, "lbl bd") + "</g>";
/* horizontal price line with the gap between quantity demanded and supplied */
function gap(p, d, s, op = 1, below) {
  const a = qd(p, d), b = qs(p, s);
  if (Math.abs(a - b) < 1) return "";
  const label = b > a ? "excess supply" : "excess demand";
  return `<g opacity="${op}">` + PM.seg(0, p, Math.max(a, b), p, "gr") + PM.seg(Math.min(a, b), p, Math.max(a, b), p, "c2") + PM.dot(a, p, "dot2", 5) + PM.dot(b, p, "dot2", 5)
    + SV.text(PM.X((a + b) / 2) + (below ? 54 : 0), PM.Y(p) + (below ? 20 : -10), label, "lbl bd t2", { "text-anchor": "middle" }) + PM.ty(Math.round(p), "£" + Math.round(p)) + "</g>";
}
const names = () => PM.label(104, 90 - 0.8 * 104 + 8, "D") + PM.label(104, 10 + 0.8 * 104 - 8, "S", "lbl bd t3");

$("#eqStatic").innerHTML = PM.axes() + dCurve(0) + sCurve(0) + names() + mark(50, 50, "equilibrium") + gap(70, 0, 0) + gap(30, 0, 0);

/* ---------- watch: market clearing ---------- */
function stADraw(s) {
  return PM.axes() + dCurve(0) + sCurve(0) + names() + gap(s.p, 0, 0, s.g) + mark(50, 50, "E", "dot1", s.e);
}
Lib.stepper($("#stA"), { w: 760, h: 400, label: "Excess supply and excess demand", base: { p: 70, g: 0, e: 0 }, draw: stADraw, steps: [
  { cap: "Demand (D) and supply (S) show the plans of buyers and sellers at each price.", s: {} },
  { cap: "At <b>£70</b> sellers offer 75 units but buyers want 25: <b>excess supply</b>.", s: { g: 1 } },
  { cap: "Unsold stock pushes the price down. Demand <b>extends</b> and supply <b>contracts</b>, so the gap narrows.", s: { p: 60, g: 1, e: 0.4 } },
  { cap: "At <b>£30</b> buyers want 75 units but sellers offer 25: <b>excess demand</b>.", s: { p: 30, g: 1 } },
  { cap: "Shortages push the price up. Demand <b>contracts</b> and supply <b>extends</b>.", s: { p: 40, g: 1, e: 0.4 } },
  { cap: "At <b>£50</b> and 50 units the market <b>clears</b>. There is no pressure for change.", s: { p: 50, g: 0, e: 1 } },
] });

/* ---------- watch: price mechanism ---------- */
function stBDraw(s) {
  const n = eqm(32, 0);
  return PM.axes() + dCurve(0) + sCurve(0) + names() + `<g opacity="${s.shift}">` + dCurve(32, "c4") + PM.label(104, 122 - 0.8 * 104 + 6, "D1", "lbl bd t4") + "</g>"
    + mark(50, 50, "E") + gap(50, 32, 0, s.gap, true) + mark(n.q, n.p, "E1", "dot4", s.new);
}
Lib.stepper($("#stB"), { w: 760, h: 400, label: "Signalling, incentive and rationing", base: { shift: 0, gap: 0, new: 0 }, draw: stBDraw, steps: [
  { cap: "The market starts at equilibrium E.", s: {} },
  { cap: "Demand rises, perhaps because the good becomes fashionable: D shifts to D1.", s: { shift: 1 } },
  { cap: "At the old price there is now <b>excess demand</b>. The shortage pushes price up.", s: { shift: 1, gap: 1 } },
  { cap: "<b>Signalling:</b> the higher price tells producers that consumers want more. <b>Incentive:</b> higher potential profit leads supply to extend.", s: { shift: 1, gap: 0.5, new: 0.6 } },
  { cap: "<b>Rationing:</b> some buyers drop out as price rises. At E1 resources have been reallocated and the market clears again.", s: { shift: 1, new: 1 } },
] });

/* ---------- explore: market lab ---------- */
const M = { d: 0, s: 0, p: 50 };
function mkt() {
  const e = eqm(M.d, M.s), a = qd(M.p, M.d), b = qs(M.p, M.s), moved = M.d || M.s;
  $("#mktSvg").innerHTML = PM.axes() + (moved ? dCurve(0, "c1 dash", { opacity: 0.45 }) + sCurve(0, "c3 dash", { opacity: 0.45 }) : "") + dCurve(M.d) + sCurve(M.s) + mark(e.q, e.p, "E") + gap(M.p, M.d, M.s);
  const diff = Math.round(Math.abs(a - b));
  $("#mktOut").innerHTML = `Equilibrium: <b>£${Math.round(e.p)}</b> and <b>${Math.round(e.q)}</b> units. At your price of £${M.p}: `
    + (diff < 1 ? "the market clears." : `<b>${b > a ? "excess supply" : "excess demand"}</b> of ${diff} units, so price is likely to ${b > a ? "fall" : "rise"}.`);
}
const sh = (v) => (v > 0 ? "right " + v : v < 0 ? "left " + -v : "none");
Lib.slider($("#slD"), { id: "dsh", label: "Shift demand ", min: -30, max: 30, step: 2, value: 0, fmt: sh, onInput: (v) => { M.d = v; mkt(); } });
Lib.slider($("#slS"), { id: "ssh", label: "Shift supply ", min: -30, max: 30, step: 2, value: 0, fmt: sh, onInput: (v) => { M.s = v; mkt(); } });
Lib.slider($("#slP"), { id: "tp", label: "Test a price ", min: 25, max: 85, value: 50, fmt: (v) => "£" + v, onInput: (v) => { M.p = v; mkt(); } });

/* ---------- explore: PES ---------- */
function pes(e) {
  const m = 1 / e, q = (80 + 50 * m) / (1 + m), p = 130 - q;
  $("#pesSvg").innerHTML = PM.axes() + PM.curve((x) => 100 - x, "c1") + PM.curve((x) => 130 - x, "c4") + PM.curve((x) => 50 + m * (x - 50), "c3")
    + mark(50, 50, "before") + mark(q, p, "after", "dot4") + PM.label(112, 18, "D1", "lbl bd t4") + PM.label(88, 12, "D");
  $("#pesOut").innerHTML = `PES = <b>${e.toFixed(1)}</b>. Price rises <b>${Math.round((p - 50) * 2)}%</b> and quantity rises <b>${Math.round((q - 50) * 2)}%</b>. `
    + (e < 1 ? "Inelastic supply: the effect falls mainly on price." : e > 1 ? "Elastic supply: the effect falls mainly on quantity." : "Unitary: equal percentage changes.");
}
Lib.slider($("#slPes"), { id: "pesv", label: "Price elasticity of supply ", min: 0.2, max: 4, step: 0.2, value: 0.4, fmt: (v) => v.toFixed(1), onInput: pes });

/* ---------- practise ---------- */
Lib.classify($("#cl1"), { prompt: "What is the likely first effect in the market for strawberries?", buckets: [{ label: "Demand right" }, { label: "Demand left" }, { label: "Supply right" }, { label: "Supply left" }], items: [
  { text: "A hot summer makes shoppers want more fruit", b: 0 }, { text: "Cream becomes much cheaper", b: 0 },
  { text: "Raspberries fall sharply in price", b: 1 }, { text: "A health scare puts buyers off", b: 1 },
  { text: "A new picking machine cuts costs", b: 2 }, { text: "The government subsidises fruit growers", b: 2 },
  { text: "Frost damages the crop", b: 3 }, { text: "Pickers' wages rise", b: 3 },
] });
Lib.classify($("#cl2"), { prompt: "Which is more likely?", buckets: [{ label: "Relatively elastic supply" }, { label: "Relatively inelastic supply" }], items: [
  { text: "A factory with plenty of spare capacity", b: 0 }, { text: "Tinned goods held in large stocks", b: 0 }, { text: "Downloads of a computer game", b: 0 }, { text: "Printed T-shirts with many small suppliers", b: 0 },
  { text: "Seats in a full stadium on match day", b: 1 }, { text: "Vintage wine from one year", b: 1 }, { text: "Newly mined copper next month", b: 1 }, { text: "Qualified surgeons this year", b: 1 },
] });
Lib.match($("#m1"), { prompt: "Match each function or term to the example.", pairs: [
  ["Rationing", "Scarce hotel rooms go to those prepared to pay the higher rate"],
  ["Signalling", "A rising price tells growers that demand is strong"],
  ["Incentive", "Higher profit tempts new firms to start producing"],
  ["Excess demand", "Queues form because the price is below equilibrium"],
  ["Excess supply", "Shops are left with unsold stock"],
] });
Lib.order($("#o1"), { prompt: "A poor harvest hits the market. Order the chain.", items: [
  "Bad weather destroys part of the crop",
  "Supply shifts to the left",
  "At the old price there is excess demand",
  "The price rises",
  "Demand contracts and supply extends",
  "A new equilibrium forms at a higher price and lower quantity",
], done: "That is the full adjustment process." });
Lib.calc($("#ca1"), { qs: [
  { q: "Price rises from £40 to £50 and quantity supplied rises from 1,000 to 1,500. Calculate PES.", a: 2, sol: "%ΔQ = 500 ÷ 1,000 = 50%. %ΔP = 10 ÷ 40 = 25%. PES = 50 ÷ 25 = <b>2</b>" },
  { q: "Qd = 100 − 2P and Qs = 3P. Find the equilibrium price.", a: 20, unit: "£", hint: "Set Qd equal to Qs.", sol: "100 − 2P = 3P, so 100 = 5P and P = <b>£20</b>" },
  { q: "Using the same equations, what is the equilibrium quantity?", a: 60, unit: "units", sol: "Qs = 3 × 20 = <b>60</b>" },
  { q: "Using the same equations, how large is the excess demand at a price of £14?", a: 30, unit: "units", sol: "Qd = 100 − 28 = 72. Qs = 42. Excess demand = <b>30</b>" },
  { q: "PES is 0.3. By what percentage will quantity supplied rise if price rises by 20%?", a: 6, unit: "%", sol: "0.3 × 20 = <b>6%</b>" },
] });
Lib.quiz($("#qz1"), { qs: [
  { q: "Which shifts the supply curve for cars to the right?", opts: ["A higher car price", "Cheaper steel", "Higher incomes", "A rise in car production taxes"], a: 1, why: "Lower costs raise supply at every price." },
  { q: "A rise in the price of a good causes:", opts: ["A shift in supply", "An extension along the supply curve", "A contraction along the supply curve", "No change"], a: 1, why: "Own price causes a movement along." },
  { q: "A vertical supply curve has PES of:", opts: ["0", "1", "Infinity", "−1"], a: 0, why: "Quantity does not respond to price." },
  { q: "In the short run:", opts: ["All factors are variable", "At least one factor is fixed", "No output can change", "Firms can freely enter"], a: 1, why: "That is the definition." },
  { q: "At a price above equilibrium there is:", opts: ["Excess demand", "Excess supply", "Market clearing", "Perfect elasticity"], a: 1, why: "Supply exceeds demand." },
  { q: "If demand falls and supply is unchanged:", opts: ["Price and quantity rise", "Price rises, quantity falls", "Price and quantity fall", "Price falls, quantity rises"], a: 2, why: "The equilibrium moves down the supply curve." },
  { q: "A high price encouraging firms to produce more is the:", opts: ["Rationing function", "Incentive function", "Store of value", "Welfare function"], a: 1, why: "Potential profit gives the incentive." },
  { q: "Spare capacity is likely to make supply:", opts: ["More elastic", "More inelastic", "Perfectly inelastic", "Negative"], a: 0, why: "Output can rise quickly." },
  { q: "If demand and supply both increase:", opts: ["Quantity rises and price is uncertain", "Price rises and quantity is uncertain", "Both certainly rise", "Both certainly fall"], a: 0, why: "Price depends on which shift is larger." },
] });
Lib.cards($("#fc1"), { cards: [
  ["Supply", "The quantity producers are willing and able to sell at each price in a period."],
  ["Conditions of supply", "Factors other than own price that shift supply."],
  ["PES", "% change in quantity supplied ÷ % change in price."],
  ["Spare capacity", "Unused resources that allow output to rise quickly."],
  ["Stocks", "Goods held ready for sale."],
  ["Short run", "A period in which at least one factor of production is fixed."],
  ["Long run", "A period in which all factors of production can be varied."],
  ["Equilibrium price", "The price at which quantity demanded equals quantity supplied."],
  ["Excess demand", "Quantity demanded exceeds quantity supplied at a given price."],
  ["Excess supply", "Quantity supplied exceeds quantity demanded at a given price."],
  ["Price mechanism", "The use of prices to allocate resources in markets."],
  ["Rationing", "Price limits a scarce good to those willing and able to pay."],
  ["Signalling", "Price changes convey information to buyers and sellers."],
  ["Incentive", "Price changes motivate producers and consumers to respond."],
  ["Invisible hand", "Smith's idea that self-interest in markets can allocate resources."],
] });
