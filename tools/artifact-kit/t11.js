/* ---------- PPF helpers: quarter-ellipse frontier, consumer goods on x, capital goods on y ---------- */
const PP = Plot({ xmax: 160, ymax: 150, xl: "Consumer goods", yl: "Capital goods" });
/* Parametric so the curve meets both axes cleanly however steep it gets. */
function ppf(a, b, cls = "c1", extra) {
  const pts = [];
  for (let i = 0; i <= 80; i++) { const t = (i / 80) * Math.PI / 2; pts.push([PP.X(a * Math.sin(t)), PP.Y(b * Math.cos(t))]); }
  return SV.path(ptsPath(pts), cls, extra);
}
const yOn = (x, a = 100, b = 100) => b * Math.sqrt(Math.max(0, 1 - (x / a) ** 2));
const pt = (x, y, name, cls = "dot1", op = 1) => `<g opacity="${op}">` + PP.dot(x, y, cls) + SV.text(PP.X(x) + 10, PP.Y(y) - 8, name, "lbl bd") + "</g>";

$("#ppfStatic").innerHTML = PP.axes() + ppf(100, 100)
  + PP.guide(40, yOn(40)) + PP.guide(80, yOn(80))
  + pt(40, yOn(40), "A") + pt(80, yOn(80), "B") + pt(40, 45, "C (inefficient)", "dot4") + pt(105, 85, "D (unobtainable)", "dot2")
  + PP.label(101, 8, "PPF");

/* ---------- watch: building the PPF ---------- */
function stADraw(s) {
  let o = PP.axes() + ppf(100, 100, "c1", { opacity: s.curve });
  o += pt(0, 100, "all capital", "dot1", s.ends) + pt(100, 0, "all consumer", "dot1", s.ends);
  o += `<g opacity="${s.move}">` + PP.guide(40, yOn(40)) + PP.guide(80, yOn(80)) + pt(40, yOn(40), "A") + pt(80, yOn(80), "B") + "</g>";
  o += pt(45, 40, "C: idle resources", "dot4", s.inside) + pt(105, 85, "D", "dot2", s.outside);
  o += ppf(145, 142, "c3", { opacity: s.out }) + SV.text(PP.X(130), PP.Y(75), "growth", "lbl bd t3", { opacity: s.out });
  o += ppf(70, 70, "c2", { opacity: s.in }) + SV.text(PP.X(30), PP.Y(55), "decline", "lbl bd t2", { opacity: s.in });
  return o;
}
Lib.stepper($("#stA"), { w: 760, h: 400, label: "Building a production possibility frontier", base: { ends: 0, curve: 0, move: 0, inside: 0, outside: 0, out: 0, in: 0 }, tween: 700, draw: stADraw, steps: [
  { cap: "An economy makes two things. With <b>all resources</b> in capital goods it makes 100 of them and no consumer goods, and the reverse at the other end.", s: { ends: 1 } },
  { cap: "Joining every maximum combination gives the <b>production possibility frontier</b>: all resources fully and efficiently used.", s: { ends: 1, curve: 1 } },
  { cap: "Moving from <b>A to B</b> gives more consumer goods but fewer capital goods. The capital goods given up are the <b>opportunity cost</b>.", s: { curve: 1, move: 1 } },
  { cap: "<b>C</b> is inside the curve: some resources are unemployed or badly used, so more of both goods is possible.", s: { curve: 1, inside: 1 } },
  { cap: "<b>D</b> is outside the curve: it cannot be produced with current resources and technology.", s: { curve: 1, outside: 1 } },
  { cap: "<b>Economic growth</b>: more or better resources, or new technology, shift the frontier <b>outwards</b>. D is now possible.", s: { curve: 1, outside: 1, out: 1 } },
  { cap: "<b>Economic decline</b>: war, disaster or resource depletion shift the frontier <b>inwards</b>.", s: { curve: 1, in: 1 } },
] });

/* ---------- watch: increasing opportunity cost ---------- */
const XS = [0, 25, 50, 75, 100], KS = XS.map((x) => Math.round(yOn(x)));
function stBDraw(s) {
  let o = PP.axes() + ppf(100, 100);
  XS.forEach((x, i) => { o += pt(x, KS[i], "", "dot1", i <= s.n + 0.01 ? 1 : 0); });
  for (let i = 1; i <= 4; i++) {
    const op = Math.max(0, Math.min(1, s.n - i + 1));
    o += `<g opacity="${op}">` + PP.seg(XS[i - 1], KS[i - 1], XS[i], KS[i - 1], "c3") + PP.seg(XS[i], KS[i - 1], XS[i], KS[i], "c2")
      + SV.text(PP.X(XS[i]) + 8, i === 1 ? PP.Y(KS[0]) - 8 : PP.Y((KS[i - 1] + KS[i]) / 2) + 4, "−" + (KS[i - 1] - KS[i]), "lbl bd t2") + "</g>";
  }
  return o + SV.text(PP.X(112), PP.Y(130), "each green step: +25 consumer", "sm bd t3") + SV.text(PP.X(112), PP.Y(120), "each red step: capital given up", "sm bd t2");
}
Lib.stepper($("#stB"), { w: 760, h: 400, label: "Increasing opportunity cost", base: { n: 0 }, tween: 800, draw: stBDraw, steps: [
  { cap: "Start with <b>100 capital goods</b> and no consumer goods. Now take equal steps of 25 consumer goods.", s: { n: 0 } },
  { cap: `The first 25 consumer goods cost only <b>${KS[0] - KS[1]} capital goods</b>: the resources moved first are those best suited to consumer goods.`, s: { n: 1 } },
  { cap: `The next 25 cost <b>${KS[1] - KS[2]}</b>.`, s: { n: 2 } },
  { cap: `The third 25 cost <b>${KS[2] - KS[3]}</b>.`, s: { n: 3 } },
  { cap: `The last 25 cost <b>${KS[3] - KS[4]}</b>. <b>Opportunity cost increases</b> because the final resources moved are poorly suited to the new use, so the curve bows outwards.`, s: { n: 4 } },
] });

/* ---------- explore: frontier lab ---------- */
const LAB = { mix: 50, idle: 0, all: 100, tech: 100 };
function lab() {
  const a = LAB.all * LAB.tech / 100, b = LAB.all, k = 1 - LAB.idle / 100;
  const x = a * LAB.mix / 100, y = yOn(x, a, b);
  const changed = a !== 100 || b !== 100;
  $("#labSvg").innerHTML = PP.axes() + (changed ? ppf(100, 100, "c1 dash") : "") + ppf(a, b, changed ? (a + b >= 200 ? "c3" : "c2") : "c1")
    + PP.guide(x * k, y * k) + pt(x * k, y * k, "now", LAB.idle ? "dot4" : "dot1");
  const next = Math.min(a, x + 10), cost = next > x ? (y - yOn(next, a, b)) / (next - x) : null;
  $("#labOut").innerHTML = `Output: <b>${Math.round(x * k)}</b> consumer and <b>${Math.round(y * k)}</b> capital goods. `
    + (LAB.idle ? "Inside the frontier: more of both is possible without giving anything up."
      : cost === null ? "All resources are in consumer goods." : `On the frontier: the next consumer goods cost about <b>${Lib.fmtN(cost)}</b> capital goods each.`);
}
const sl = (el, id, label, min, max, key, fmt) => Lib.slider($(el), { id, label, min, max, value: LAB[key], fmt, onInput: (v) => { LAB[key] = v; lab(); } });
sl("#slMix", "mix", "Output mix, towards consumer goods ", 0, 100, "mix", (v) => v + "%");
sl("#slIdle", "idle", "Output lost to idle resources ", 0, 50, "idle", (v) => v + "%");
sl("#slAll", "all", "Quantity and quality of all resources ", 70, 130, "all", (v) => v + "%");
sl("#slTech", "tech", "Technology in consumer goods only ", 80, 120, "tech", (v) => v + "%");

/* ---------- explore: investment ---------- */
function invest(s) {
  /* 20% of resources just replaces worn-out capital; anything above that adds to potential */
  const future = 100 + (s - 20) * 0.9, now = Math.sin((1 - s / 100) * Math.PI / 2) * 100, k = Math.cos((1 - s / 100) * Math.PI / 2) * 100;
  const cls = future >= 100 ? "c3" : "c2";
  $("#invSvg").innerHTML = PP.axes() + ppf(100, 100) + ppf(future, future, cls + " dash") + PP.guide(now, k) + pt(now, k, "today")
    + SV.text(PP.X(112), PP.Y(130), "solid: today", "sm bd t1") + SV.text(PP.X(112), PP.Y(120), "dashed: in ten years", "sm bd " + (future >= 100 ? "t3" : "t2"));
  $("#invOut").innerHTML = `Today: <b>${Math.round(now)}</b> consumer goods. `
    + (s < 20 ? "Capital is not being replaced, so the frontier could shift <b>inwards</b>."
      : s === 20 ? "Investment only replaces worn-out capital: the frontier stays put."
        : `The frontier could shift <b>outwards by about ${Math.round(future - 100)}%</b>, at the cost of less consumption now.`);
}
Lib.slider($("#slInv"), { id: "inv", label: "Share of resources producing capital goods ", min: 0, max: 60, value: 20, fmt: (v) => v + "%", onInput: invest });

/* ---------- practise ---------- */
Lib.classify($("#cl1"), { prompt: "Can evidence test it, or does it rest on a value judgement?", buckets: [{ label: "Positive" }, { label: "Normative" }], items: [
  { text: "A higher minimum wage will reduce employment", b: 0 }, { text: "UK inflation was higher in 2022 than in 2020", b: 0 },
  { text: "A subsidy to bus firms is likely to lower fares", b: 0 }, { text: "Cutting income tax causes unemployment to rise", b: 0 },
  { text: "The government should raise the minimum wage", b: 1 }, { text: "Inequality in the UK is unacceptably high", b: 1 },
  { text: "Health care ought to be free for everyone", b: 1 }, { text: "Reducing unemployment matters more than reducing inflation", b: 1 },
] });
Lib.classify($("#cl2"), { prompt: "What is the most likely effect?", buckets: [{ label: "Movement along" }, { label: "Outward shift" }, { label: "Inward shift" }, { label: "Move from inside towards the curve" }], items: [
  { text: "Resources switch from consumer goods to capital goods", b: 0 }, { text: "A government moves spending from health to defence (health and defence axes)", b: 0 },
  { text: "A training programme raises workers' skills", b: 1 }, { text: "Large new mineral deposits are discovered and developed", b: 1 },
  { text: "An earthquake destroys factories and roads", b: 2 }, { text: "Many working-age people emigrate", b: 2 },
  { text: "Unemployed workers find jobs in a recovery", b: 3 }, { text: "Idle factories restart as demand returns", b: 3 },
] });
Lib.classify($("#cl3"), { prompt: "Sort the resources.", buckets: [{ label: "Land" }, { label: "Labour" }, { label: "Capital" }, { label: "Enterprise" }], items: [
  { text: "A forest", b: 0 }, { text: "Natural gas reserves", b: 0 }, { text: "A nurse's time", b: 1 }, { text: "A software developer's skill", b: 1 },
  { text: "A delivery van", b: 2 }, { text: "A factory robot", b: 2 }, { text: "A founder risking savings to start a cafe", b: 3 }, { text: "An owner combining staff and equipment in a new way", b: 3 },
] });
Lib.match($("#m1"), { prompt: "Match each function of money to the example.", pairs: [
  ["Medium of exchange", "Paying for lunch with a bank card"],
  ["Measure of value", "Comparing two laptops by their price tags"],
  ["Store of value", "Saving this month's pay to spend next year"],
  ["Method of deferred payment", "Buying a car now and repaying a loan over three years"],
] });
Lib.order($("#o1"), { prompt: "Order the chain of reasoning.", items: [
  "More resources are used to make capital goods",
  "Fewer consumer goods are available today (opportunity cost)",
  "Workers have more and better equipment",
  "Labour productivity rises",
  "Productive potential increases and the PPF shifts outwards",
  "More consumer goods can be produced in the future",
], done: "That chain earns analysis marks." });
Lib.calc($("#ca1"), { qs: [
  { q: "A PPF runs through A (30 consumer, 95 capital) and B (50 consumer, 85 capital). What is the opportunity cost, in capital goods, of one extra consumer good when moving from A to B?", a: 0.5, hint: "Capital given up ÷ consumer gained.", sol: "(95 − 85) ÷ (50 − 30) = 10 ÷ 20 = <b>0.5</b>" },
  { q: "A straight-line PPF shows a maximum of 200 tonnes of wheat or 50 tractors. What is the opportunity cost of one tractor in tonnes of wheat?", a: 4, unit: "tonnes", sol: "200 ÷ 50 = <b>4 tonnes</b>" },
  { q: "Working alone, 5 workers make 100 chairs a week. With a division of labour they make 140. What is the percentage rise in productivity?", a: 40, unit: "%", hint: "Change ÷ original × 100.", sol: "(140 − 100) ÷ 100 × 100 = <b>40%</b>" },
  { q: "The wage bill is £2,800 a week. By how much does labour cost per chair fall when weekly output rises from 100 to 140?", a: 8, unit: "£", hint: "Wage bill ÷ output, before and after.", sol: "£2,800 ÷ 100 = £28 and £2,800 ÷ 140 = £20, a fall of <b>£8</b>" },
] });
Lib.quiz($("#qz1"), { qs: [
  { q: "Opportunity cost is best defined as:", opts: ["The money price of a good", "The next best alternative forgone", "All the alternatives given up", "The cost of producing one more unit"], a: 1, why: "Only the next best alternative counts." },
  { q: "Which is a normative statement?", opts: ["Taxes on sugar reduce sales of sugary drinks", "Unemployment fell last year", "The government should tax sugary drinks more", "Higher interest rates raise saving"], a: 2, why: "'Should' signals a value judgement." },
  { q: "Ceteris paribus means:", opts: ["All other things held equal", "Buyer beware", "Wants are unlimited", "Resources are scarce"], a: 0, why: "It isolates the effect of one variable." },
  { q: "A point inside a PPF shows:", opts: ["An unobtainable output", "Productive efficiency", "Unused or inefficiently used resources", "Economic growth"], a: 2, why: "More of both goods could be produced." },
  { q: "A PPF bowed outwards from the origin shows:", opts: ["Constant opportunity cost", "Increasing opportunity cost", "Zero opportunity cost", "Falling opportunity cost"], a: 1, why: "Resources are not equally suited to both uses." },
  { q: "Which is a non-renewable resource?", opts: ["Wind", "Timber from managed forests", "Fish stocks", "Crude oil"], a: 3, why: "Oil cannot be replaced on a human timescale." },
  { q: "Which is a likely disadvantage of the division of labour?", opts: ["Lower output per worker", "Longer training", "Boredom and higher staff turnover", "No scope for specialist machinery"], a: 2, why: "Repetitive tasks may reduce motivation." },
  { q: "In a free market economy, resources are mainly allocated by:", opts: ["The price mechanism", "State planners", "Custom", "A central bank"], a: 0, why: "Prices signal, incentivise and ration." },
  { q: "Who argued that planners cannot gather the knowledge carried by prices?", opts: ["Marx", "Hayek", "Keynes", "No economist"], a: 1, why: "This is Hayek's central argument against planning." },
  { q: "Rapid inflation most directly weakens money as:", opts: ["A factor of production", "A store of value", "A capital good", "A free good"], a: 1, why: "Saved money buys less later." },
] });
Lib.cards($("#fc1"), { cards: [
  ["Social science", "The study of human behaviour and society, where controlled experiments are rarely possible."],
  ["Model", "A simplified representation of reality used to explain and predict."],
  ["Ceteris paribus", "All other things held equal."],
  ["Positive statement", "A statement that can be tested against evidence."],
  ["Normative statement", "A statement based on a value judgement about what ought to happen."],
  ["Scarcity", "Unlimited wants but finite resources."],
  ["Factors of production", "Land, labour, capital and enterprise."],
  ["Renewable resource", "A resource that can replenish if not used faster than it renews."],
  ["Non-renewable resource", "A resource with a finite stock that cannot be replaced on a human timescale."],
  ["Opportunity cost", "The next best alternative forgone when a choice is made."],
  ["Production possibility frontier", "The maximum combinations of two goods when resources are fully and efficiently used."],
  ["Productive efficiency", "No more of one good can be made without making less of another."],
  ["Allocative efficiency", "The mix of output matches what society wants."],
  ["Economic growth", "A rise in productive potential, shown by an outward shift of the PPF."],
  ["Capital goods", "Goods used to produce other goods."],
  ["Consumer goods", "Goods that satisfy wants directly."],
  ["Depreciation", "The wearing out of capital over time."],
  ["Specialisation", "Concentrating on a limited range of goods or tasks."],
  ["Division of labour", "Splitting production into tasks done by different workers."],
  ["Medium of exchange", "Money accepted in payment for goods and services."],
  ["Deferred payment", "Money used to settle debts at a later date."],
  ["Free market economy", "Resources allocated by the price mechanism with private ownership."],
  ["Command economy", "Resources allocated by the government, usually with state ownership."],
  ["Mixed economy", "Resources allocated by both markets and the government."],
  ["Invisible hand", "Smith's idea that self-interest in markets can serve society."],
] });
