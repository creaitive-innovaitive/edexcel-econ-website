const PT = Plot({ xmax: 110, ymax: 110, xl: "Quantity", yl: "Price (£)" });
const mark = (q, p, name, cls = "dot1") => PT.guide(q, p) + PT.dot(q, p, cls) + SV.text(PT.X(q) + 10, PT.Y(p) + 4, name, "lbl bd");
const area = (pts, cls) => SV.poly(pts.map(([q, p]) => [PT.X(q), PT.Y(p)]), cls);
const say = (q, p, txt, cls = "lbl bd") => SV.text(PT.X(q), PT.Y(p), txt, cls, { "text-anchor": "middle" });
const money = (v) => "£" + Math.round(v).toLocaleString("en-GB");

/* t > 0 is a tax per unit, t < 0 a subsidy. Demand and supply pivot on (50, 50) with slopes md and ms. */
function wedge(t, md = 1, ms = 1) {
  const q = 50 - t / (md + ms), pc = 50 - md * (q - 50);
  return { q, pc, pp: pc - t };
}
function taxPicture(t, md, ms, labels = true) {
  const w = wedge(t, md, ms), on = Math.abs(t) > 0.5;
  let o = PT.axes();
  if (on) o += PT.rect(0, Math.min(50, w.pc), w.q, Math.max(50, w.pc), "f1") + PT.rect(0, Math.min(50, w.pp), w.q, Math.max(50, w.pp), "f4");
  o += PT.curve((x) => 50 - md * (x - 50), "c1") + PT.curve((x) => 50 + ms * (x - 50), "c3");
  if (on) o += PT.curve((x) => 50 + t + ms * (x - 50), t > 0 ? "c2" : "c4") + mark(w.q, w.pc, "") + PT.dot(w.q, w.pp, t > 0 ? "dot2" : "dot4")
    + PT.ty(Math.round(w.pc), "Pc " + Math.round(w.pc)) + PT.ty(Math.round(w.pp), "Pp " + Math.round(w.pp)) + PT.tx(w.q, "Q2");
  o += mark(50, 50, "");
  /* drop the starting labels when they would collide with the new ones */
  if (!on || Math.min(Math.abs(w.pc - 50), Math.abs(w.pp - 50)) >= 5) o += PT.ty(50, "P1 50");
  if (!on || Math.abs(w.q - 50) >= 5) o += PT.tx(50, "Q1");
  if (labels) {
    const end = (m, extra) => { const x = Math.min(92, 50 + (52 - extra) / m); return [x, 50 + extra + m * (x - 50)]; };
    const s = end(ms, 0), d = Math.min(95, 50 + 44 / md);
    o += PT.label(s[0], s[1] - 7, "S", "lbl bd t3") + PT.label(d, 50 - md * (d - 50) + 5, "D");
    if (on) { const n = end(ms, t); o += PT.label(n[0], n[1] - 7, t > 0 ? "S + tax" : "S + subsidy", t > 0 ? "lbl bd t2" : "lbl bd t4"); }
  }
  return o;
}

$("#csStatic").innerHTML = PT.axes() + area([[0, 100], [50, 50], [0, 50]], "f1") + area([[0, 0], [50, 50], [0, 50]], "f4")
  + PT.curve((x) => 100 - x, "c1") + PT.curve((x) => x, "c3") + mark(50, 50, "E") + say(16, 63, "Consumer surplus", "lbl bd t1") + say(16, 34, "Producer surplus", "lbl bd t4")
  + PT.label(92, 12, "D") + PT.label(92, 85, "S", "lbl bd t3") + PT.ty(50, "P") + PT.tx(50, "Q");
$("#taxStatic").innerHTML = taxPicture(24, 1, 1);
$("#subStatic").innerHTML = taxPicture(-24, 1, 1);

/* ---------- watch ---------- */
const BASE = (draw) => ({ w: 760, h: 400, base: { t: 0 }, draw });
Lib.stepper($("#stA"), { ...BASE((s) => taxPicture(s.t, 1.8, 0.7)), label: "Incidence of a specific tax", steps: [
  { cap: "Equilibrium with no tax: price £50, quantity 50. Here demand is <b>less elastic</b> (steeper) than supply.", s: {} },
  { cap: "A specific tax raises costs. Supply shifts <b>up by the full tax</b>.", s: { t: 25 } },
  { cap: "Consumers now pay <b>Pc = £68</b>. Producers keep only <b>Pp = £43</b> after tax. Quantity falls to 40.", s: { t: 25 } },
  { cap: "The upper area is the <b>consumer burden</b> (£18 a unit) and the lower the <b>producer burden</b> (£7 a unit). The steeper side, demand, pays more.", s: { t: 25 } },
] });
Lib.stepper($("#stB"), { ...BASE((s) => taxPicture(s.t, 0.7, 1.8)), label: "Incidence of a subsidy", steps: [
  { cap: "Equilibrium with no subsidy. This time demand is <b>more elastic</b> (flatter) than supply.", s: {} },
  { cap: "A subsidy of £25 a unit lowers costs: supply shifts <b>down by the full subsidy</b>.", s: { t: -25 } },
  { cap: "Consumers pay <b>£43</b>, producers receive <b>£68</b> including the subsidy, and quantity rises to 60.", s: { t: -25 } },
  { cap: "Both areas together are the <b>cost to government</b>: £25 × 60 = £1,500. The producer gain is the larger share because supply is less elastic.", s: { t: -25 } },
] });

/* ---------- explore ---------- */
const T = { t: 20, md: 1, ms: 1 };
function taxLab() {
  const w = wedge(T.t, T.md, T.ms);
  $("#taxSvg").innerHTML = taxPicture(T.t, T.md, T.ms);
  const c = Math.abs(w.pc - 50) * w.q, p = Math.abs(50 - w.pp) * w.q, share = Math.round(T.md / (T.md + T.ms) * 100);
  $("#taxOut").innerHTML = !T.t ? "No tax or subsidy: price £50, quantity 50."
    : `Consumers pay £${Lib.fmtN(w.pc, 1)}, producers receive £${Lib.fmtN(w.pp, 1)}, quantity <b>${Lib.fmtN(w.q, 1)}</b>. `
    + (T.t > 0 ? `Government revenue <b>${money(T.t * w.q)}</b>: consumers bear ${money(c)} (${share}%), producers ${money(p)} (${100 - share}%).`
      : `Cost to government <b>${money(-T.t * w.q)}</b>: consumers gain ${money(c)} (${share}%), producers ${money(p)} (${100 - share}%).`);
}
const steep = (v) => (v < 0.9 ? "elastic" : v > 1.1 ? "inelastic" : "medium");
Lib.slider($("#slT"), { id: "tx", label: "Per unit ", min: -30, max: 30, step: 2, value: 20, fmt: (v) => (v > 0 ? "tax £" + v : v < 0 ? "subsidy £" + -v : "none"), onInput: (v) => { T.t = v; taxLab(); } });
Lib.slider($("#slMd"), { id: "md", label: "Demand ", min: 0.4, max: 2, step: 0.2, value: 1, fmt: steep, onInput: (v) => { T.md = v; taxLab(); } });
Lib.slider($("#slMs"), { id: "ms", label: "Supply ", min: 0.4, max: 2, step: 0.2, value: 1, fmt: steep, onInput: (v) => { T.ms = v; taxLab(); } });

/* ---------- practise ---------- */
Lib.classify($("#cl1"), { prompt: "Who is likely to bear the larger share?", buckets: [{ label: "Consumers" }, { label: "Producers" }], items: [
  { text: "PED −0.2, PES 1.5", b: 0 }, { text: "An addictive good with many flexible suppliers", b: 0 }, { text: "Fuel for commuters in the short run", b: 0 }, { text: "A vertical demand curve", b: 0 },
  { text: "PED −3, PES 0.4", b: 1 }, { text: "One brand with many close substitutes and fixed capacity", b: 1 }, { text: "A horizontal demand curve", b: 1 }, { text: "A vertical supply curve", b: 1 },
] });
Lib.classify($("#cl2"), { prompt: "Pick the main reason.", buckets: [{ label: "Influence of others" }, { label: "Habit" }, { label: "Weakness at computation" }], items: [
  { text: "Buying trainers because everyone in the group has them", b: 0 }, { text: "Joining a long queue assuming the food must be good", b: 0 },
  { text: "Ordering the same coffee daily without looking at the menu", b: 1 }, { text: "Staying with a bank for 20 years without comparing", b: 1 },
  { text: "Choosing the multipack that costs more per item", b: 2 }, { text: "Ignoring the total interest on a loan with low monthly payments", b: 2 },
] });
Lib.match($("#m1"), { prompt: "Match each term to its meaning.", pairs: [
  ["Consumer surplus", "Willingness to pay minus the price paid"],
  ["Producer surplus", "Price received minus the lowest acceptable price"],
  ["Specific tax", "A fixed amount charged on each unit"],
  ["Ad valorem tax", "A percentage added to the price"],
  ["Subsidy", "A government payment that lowers producers' costs"],
  ["Incidence", "How a tax burden or subsidy gain is shared"],
] });
Lib.order($("#o1"), { prompt: "Order the chain of reasoning.", items: [
  "The government imposes a specific tax on a good",
  "Producers' costs per unit rise",
  "Supply shifts to the left",
  "The market price rises",
  "Quantity demanded contracts",
  "Government collects tax on the smaller quantity",
], done: "Follow the same pattern for a subsidy, in reverse." });
Lib.calc($("#ca1"), { qs: [
  { q: "Demand meets the price axis at £40. The market price is £25 and quantity is 600. Calculate consumer surplus.", a: 4500, unit: "£", hint: "½ × base × height.", sol: "½ × 600 × (40 − 25) = <b>£4,500</b>" },
  { q: "Supply meets the price axis at £10 in the same market. Calculate producer surplus.", a: 4500, unit: "£", sol: "½ × 600 × (25 − 10) = <b>£4,500</b>" },
  { q: "A £4 specific tax leaves quantity at 2,000. What is government revenue?", a: 8000, unit: "£", sol: "£4 × 2,000 = <b>£8,000</b>" },
  { q: "That tax raised the price from £20 to £23. What total amount do consumers bear?", a: 6000, unit: "£", sol: "£3 × 2,000 = <b>£6,000</b>" },
  { q: "A £6 subsidy lowers price from £30 to £26 and quantity rises to 1,500. What is the total producer gain?", a: 3000, unit: "£", hint: "Producers keep the part not passed on.", sol: "(£6 − £4) × 1,500 = <b>£3,000</b>" },
] });
Lib.quiz($("#qz1"), { qs: [
  { q: "Consumer surplus is the area:", opts: ["Below supply and above price", "Below demand and above price", "Above demand", "Below price and above supply"], a: 1, why: "Willingness to pay exceeds the price." },
  { q: "A specific tax shifts supply:", opts: ["Parallel upwards", "Parallel downwards", "To a flatter curve", "Not at all"], a: 0, why: "The same amount is added at every quantity." },
  { q: "VAT is:", opts: ["A specific tax", "An ad valorem tax", "A subsidy", "A direct tax"], a: 1, why: "It is a percentage of price." },
  { q: "Consumers bear more of a tax when:", opts: ["Demand is more elastic than supply", "Demand is less elastic than supply", "Supply is perfectly inelastic", "Demand is perfectly elastic"], a: 1, why: "They find it harder to switch." },
  { q: "A subsidy is likely to:", opts: ["Raise price and cut quantity", "Cut price and raise quantity", "Cut both", "Raise both"], a: 1, why: "Supply shifts right." },
  { q: "The cost of a subsidy equals:", opts: ["Subsidy × old quantity", "Subsidy × new quantity", "Price change × old quantity", "New price × quantity"], a: 1, why: "It is paid on every unit now sold." },
  { q: "Staying on a poor tariff through inertia illustrates:", opts: ["Utility maximisation", "Habitual behaviour", "Producer surplus", "A condition of supply"], a: 1, why: "Routine replaces comparison." },
  { q: "If supply increases, consumer surplus is likely to:", opts: ["Rise", "Fall", "Become zero", "Equal producer surplus"], a: 0, why: "Lower price and more bought." },
] });
Lib.cards($("#fc1"), { cards: [
  ["Consumer surplus", "The difference between what consumers are willing to pay and what they pay."],
  ["Producer surplus", "The difference between the price producers receive and the lowest they would accept."],
  ["Indirect tax", "A tax on spending, collected by the seller."],
  ["Specific tax", "A fixed amount per unit."],
  ["Ad valorem tax", "A tax set as a percentage of price."],
  ["Tax incidence", "How the burden of a tax is shared between consumers and producers."],
  ["Government revenue", "Tax per unit × quantity sold after the tax."],
  ["Subsidy", "A government payment to producers that lowers costs."],
  ["Consumer subsidy", "The part of a subsidy passed on as a lower price."],
  ["Producer subsidy", "The part of a subsidy producers keep."],
  ["Herd behaviour", "Following the choices of others."],
  ["Habitual behaviour", "Repeating choices from routine without weighing alternatives."],
  ["Computation weakness", "Difficulty calculating which option gives the best value."],
  ["Inertia", "A tendency to leave things as they are."],
] });
