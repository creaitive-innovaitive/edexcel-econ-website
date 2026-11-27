const PX = Plot({ xmax: 110, ymax: 125, xl: "Quantity", yl: "Costs and benefits (£)" });
const MPB = (q) => 90 - 0.8 * q, MPC = (q) => 10 + 0.8 * q;
const mark = (q, p, qn, pn) => PX.guide(q, p) + PX.dot(q, p) + PX.tx(q, qn) + PX.ty(p, pn);
const tri = (pts, cls) => SV.poly(pts.map(([q, p]) => [PX.X(q), PX.Y(p)]), cls);
const fade = (op, inner) => `<g opacity="${op}">${inner}</g>`;
const name = (q, p, txt, cls) => PX.label(q, p, txt, cls);

/* External cost of production: MSC sits `e` above MPC. */
function negDraw(e, s = { social: 1, opt: 1, loss: 1 }) {
  const q = (80 - e) / 1.6, p = MPB(q), on = e > 0.5;
  let o = PX.axes();
  if (on) o += fade(s.loss, tri([[q, p], [50, 50 + e], [50, 50]], "f2"));
  o += PX.curve(MPB, "c1") + PX.curve(MPC, "c3") + name(96, MPB(96) + 8, "MPB = MSB", "lbl bd t1") + name(96, MPC(96) - 8, "MPC", "lbl bd t3") + mark(50, 50, "Q1", on && e < 12 ? "" : "P1");
  if (on) o += fade(s.social, PX.curve((x) => MPC(x) + e, "c2") + PX.label(84, MPC(84) + e + 6, "MSC", "lbl bd t2", "end")) + fade(s.opt, mark(q, p, "Q2", "P2"));
  return o;
}
/* External benefit of consumption: MSB sits `b` above MPB. */
function posDraw(b, s = { social: 1, opt: 1, gain: 1 }) {
  const q = (80 + b) / 1.6, p = MPC(q), on = b > 0.5;
  let o = PX.axes();
  if (on) o += fade(s.gain, tri([[50, 50], [50, 50 + b], [q, p]], "f3"));
  o += PX.curve(MPB, "c1") + PX.curve(MPC, "c3") + PX.label(86, MPB(86) - 8, "MPB", "lbl bd t1", "end") + name(96, MPC(96) - 8, "MPC = MSC", "lbl bd t3") + mark(50, 50, "Q1", on && b < 12 ? "" : "P1");
  if (on) o += fade(s.social, PX.curve((x) => MPB(x) + b, "c4") + name(96, MPB(96) + b + 6, "MSB", "lbl bd t4")) + fade(s.opt, mark(q, p, "Q2", "P2"));
  return o;
}
$("#negStatic").innerHTML = negDraw(24);
$("#posStatic").innerHTML = posDraw(24);

/* ---------- watch ---------- */
Lib.stepper($("#stA"), { w: 760, h: 400, label: "External costs of production", base: { social: 0, opt: 0, loss: 0 }, draw: (s) => negDraw(24, s), steps: [
  { cap: "The market sets output where <b>MPB = MPC</b>: quantity Q1 at price P1. Firms count only their own costs.", s: {} },
  { cap: "Production also imposes <b>external costs</b>. Adding them gives <b>MSC</b>, above MPC.", s: { social: 1 } },
  { cap: "The <b>social optimum</b> is where <b>MSB = MSC</b>: a lower quantity Q2 and a higher price P2.", s: { social: 1, opt: 1 } },
  { cap: "From Q2 to Q1 each unit costs society more than its benefit. The triangle is the <b>welfare loss</b> from over-production.", s: { social: 1, opt: 1, loss: 1 } },
] });
Lib.stepper($("#stB"), { w: 760, h: 400, label: "External benefits of consumption", base: { social: 0, opt: 0, gain: 0 }, draw: (s) => posDraw(24, s), steps: [
  { cap: "Consumers buy where <b>MPB = MPC</b>: quantity Q1. They count only their own benefit.", s: {} },
  { cap: "Consumption also helps third parties. Adding the external benefit gives <b>MSB</b>, above MPB.", s: { social: 1 } },
  { cap: "The <b>social optimum</b> is where <b>MSB = MSC</b>: the higher quantity Q2.", s: { social: 1, opt: 1 } },
  { cap: "From Q1 to Q2 each unit is worth more to society than it costs. The triangle is the <b>welfare gain</b> the market misses.", s: { social: 1, opt: 1, gain: 1 } },
] });

/* ---------- explore: externality size ---------- */
function exLab(v) {
  const size = Math.abs(v), q = (80 + v) / 1.6, area = 0.5 * Math.abs(q - 50) * size;
  $("#exSvg").innerHTML = v > 0 ? posDraw(v) : negDraw(size);
  $("#exOut").innerHTML = !v ? "No externality: the market output of 50 is also the social optimum."
    : `Market output 50, social optimum <b>${Lib.fmtN(q, 1)}</b>. The market ${v < 0 ? "over-produces" : "under-consumes"} by ${Lib.fmtN(Math.abs(q - 50), 1)} units. `
    + `${v < 0 ? "Welfare loss" : "Potential welfare gain"}: ½ × ${Lib.fmtN(Math.abs(q - 50), 1)} × £${size} = <b>£${Lib.fmtN(area, 0)}</b>.`;
}
Lib.slider($("#slEx"), { id: "exv", label: "External effect per unit ", min: -32, max: 32, step: 4, value: -24, fmt: (v) => (v < 0 ? "cost £" + -v : v > 0 ? "benefit £" + v : "none"), onInput: exLab });

/* ---------- explore: free rider ---------- */
function ride(n) {
  const COST = 1200, FEE = 15, VALUE = 20;
  const withYou = (n + 1) * FEE >= COST, without = n * FEE >= COST;
  const show = (lit, paid) => `<p>Lights ${lit ? "<b>are provided</b>" : "<b>are not provided</b>"}.<br>Your net gain: <b>£${(lit ? VALUE : 0) - paid}</b></p>`;
  /* charges are refunded if the scheme cannot be funded */
  $("#ridePay").innerHTML = show(withYou, withYou ? FEE : 0);
  $("#rideFree").innerHTML = show(without, 0);
  $("#rideOut").innerHTML = without ? "Enough others pay, so you gain more by <b>free riding</b>."
    : withYou ? "Your payment is the one that makes the difference, so paying is worthwhile. With 100 households this is unlikely to be obvious in advance."
      : "Too few pay and the lights are missing, although the 100 households together value them at £2,000, more than the £1,200 cost.";
}
Lib.slider($("#slRide"), { id: "riders", label: "Other households paying ", min: 0, max: 99, value: 50, onInput: ride });

/* ---------- practise ---------- */
Lib.classify($("#cl1"), { prompt: "Sort each third-party effect.", buckets: [{ label: "External cost of production" }, { label: "External cost of consumption" }, { label: "External benefit of production" }, { label: "External benefit of consumption" }], items: [
  { text: "A factory pollutes a river used by anglers", b: 0 }, { text: "Night-time quarry blasting disturbs villagers", b: 0 },
  { text: "Passive smoking in a family home", b: 1 }, { text: "Car commuters add to congestion", b: 1 },
  { text: "A firm's training leaves workers who later help other employers", b: 2 }, { text: "A beekeeper's bees pollinate a neighbour's orchard", b: 2 },
  { text: "Vaccination protects other people", b: 3 }, { text: "A restored house front improves the street for neighbours", b: 3 },
] });
Lib.classify($("#cl2"), { prompt: "Think about rivalry and excludability.", buckets: [{ label: "Public good" }, { label: "Private good" }, { label: "Quasi-public good" }], items: [
  { text: "National defence", b: 0 }, { text: "Street lighting", b: 0 }, { text: "A tidal flood barrier", b: 0 },
  { text: "A cinema ticket for a numbered seat", b: 1 }, { text: "A chocolate bar", b: 1 }, { text: "A haircut", b: 1 },
  { text: "A free road that becomes congested at peak times", b: 2 }, { text: "A free public beach that gets crowded", b: 2 },
] });
Lib.match($("#m1"), { prompt: "Match each term to its meaning.", pairs: [
  ["Third party", "Someone affected who is not part of the transaction"],
  ["Social cost", "Private cost plus external cost"],
  ["Non-rival", "One person's use does not reduce another's"],
  ["Non-excludable", "Non-payers cannot be stopped from using it"],
  ["Free rider", "Someone who benefits without paying"],
  ["Asymmetric information", "One side of a deal knows more than the other"],
] });
Lib.order($("#o1"), { prompt: "Order the chain of reasoning.", items: [
  "A good is non-excludable",
  "People can benefit from it without paying",
  "Individuals have an incentive to let others pay",
  "A private firm cannot collect enough revenue",
  "The good is under-provided or not provided by the market",
], done: "That is the free rider problem." });
Lib.calc($("#ca1"), { qs: [
  { q: "Marginal private cost is £14 and marginal external cost is £6. What is marginal social cost?", a: 20, unit: "£", sol: "£14 + £6 = <b>£20</b>" },
  { q: "Marginal social benefit is £35 and marginal private benefit is £27. What is the marginal external benefit?", a: 8, unit: "£", sol: "£35 − £27 = <b>£8</b>" },
  { q: "Market output is 800 and the social optimum is 600. At 800 units MSC exceeds MSB by £10. Both are straight lines. Calculate the welfare loss.", a: 1000, unit: "£", hint: "½ × base × height.", sol: "½ × 200 × £10 = <b>£1,000</b>" },
  { q: "MPB = 100 − Q, MPC = 20 + Q, and there is a constant external cost of £20 per unit. What is the socially optimal output?", a: 30, unit: "units", hint: "MSC = MPC + external cost.", sol: "100 − Q = 40 + Q, so 2Q = 60 and Q = <b>30</b>" },
  { q: "In the same market, what is the free market output?", a: 40, unit: "units", sol: "100 − Q = 20 + Q, so Q = <b>40</b>" },
] });
Lib.quiz($("#qz1"), { qs: [
  { q: "Market failure means:", opts: ["A firm goes bankrupt", "Resources are allocated inefficiently by the market", "Prices rise", "A government overspends"], a: 1, why: "Net social welfare is not maximised." },
  { q: "An externality affects:", opts: ["Only the buyer", "Only the seller", "A third party", "Only the government"], a: 2, why: "It spills over beyond the transaction." },
  { q: "With external costs of production, a free market tends to:", opts: ["Under-produce and over-price", "Over-produce and under-price", "Produce the optimum", "Produce nothing"], a: 1, why: "Firms ignore part of the cost." },
  { q: "The social optimum is where:", opts: ["MPB = MPC", "MSB = MSC", "MSC = 0", "MPB = MSC only at zero output"], a: 1, why: "All costs and benefits are counted." },
  { q: "Goods with external benefits tend to be:", opts: ["Over-consumed", "Under-consumed", "Non-rival", "Free"], a: 1, why: "Consumers ignore gains to others." },
  { q: "Which pair defines a public good?", opts: ["Rival and excludable", "Non-rival and non-excludable", "Free and government run", "Scarce and rival"], a: 1, why: "These are the two features." },
  { q: "The free rider problem arises because of:", opts: ["Rivalry", "Non-excludability", "High prices", "Symmetric information"], a: 1, why: "Non-payers cannot be kept out." },
  { q: "A used car seller knowing about a hidden fault is:", opts: ["Symmetric information", "Asymmetric information", "A public good", "An external benefit"], a: 1, why: "One side knows more." },
  { q: "An information gap about the harm from smoking is likely to cause:", opts: ["Under-consumption", "Over-consumption", "A missing market", "Perfect competition"], a: 1, why: "Private harm is underrated." },
] });
Lib.cards($("#fc1"), { cards: [
  ["Market failure", "An inefficient allocation of resources by the price mechanism."],
  ["Externality", "A cost or benefit to a third party not reflected in the market price."],
  ["Private cost", "A cost paid by the producer or consumer making the decision."],
  ["External cost", "A cost borne by third parties."],
  ["Social cost", "Private cost plus external cost."],
  ["Private benefit", "A benefit to the producer or consumer making the decision."],
  ["External benefit", "A benefit to third parties."],
  ["Social benefit", "Private benefit plus external benefit."],
  ["Social optimum", "The output where marginal social benefit equals marginal social cost."],
  ["Welfare loss", "Net social welfare lost by producing at the wrong output."],
  ["Public good", "A good that is non-rival and non-excludable."],
  ["Private good", "A good that is rival and excludable."],
  ["Quasi-public good", "A good with some, but not all or not always, public good features."],
  ["Free rider problem", "People benefit without paying, so the market may under-provide."],
  ["Missing market", "No market supplies a good that society values."],
  ["Symmetric information", "Both sides have the same relevant information."],
  ["Asymmetric information", "One side has more or better information."],
] });
