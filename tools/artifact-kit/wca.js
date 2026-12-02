const op = (v) => ({ style: "opacity:" + v });
/* Monopoly: AR = 24 - 0.1Q, MR = 24 - 0.2Q, MC = 4 + 0.05Q, AC = 4 + 0.025Q + 560/Q. MC = MR at Q = 80, P = 16, MC = 8, AC = 13. */
const PM = Plot({ xmax: 250, ymax: 26, xl: "Quantity", yl: "Price / costs (£)" });
const ARf = (q) => 24 - 0.1 * q, MRf = (q) => 24 - 0.2 * q, MCf = (q) => 4 + 0.05 * q, ACf = (q) => 4 + 0.025 * q + 560 / q;
const QM = 80, PMn = ARf(QM), ACM = ACf(QM), MCM = MCf(QM), QMIN = Math.sqrt(560 / 0.025);
function monoDraw(s) {
  let o = PM.axes();
  o += PM.curve(ARf, "c1", 0, 240, op(s.ar)) + SV.text(PM.X(238), PM.Y(ARf(238)) - 8, "AR = D", "lbl bd t1", { "text-anchor": "end", style: "opacity:" + s.ar });
  o += PM.curve(MRf, "c2", 0, 120, op(s.mr)) + SV.text(PM.X(118), PM.Y(MRf(118)) + 18, "MR", "lbl bd t2", { "text-anchor": "end", style: "opacity:" + s.mr });
  o += PM.curve(MCf, "c4", 0, 248, op(s.mc)) + SV.text(PM.X(248), PM.Y(MCf(248)) - 8, "MC", "lbl bd t4", { "text-anchor": "end", style: "opacity:" + s.mc });
  o += PM.curve(ACf, "c3", 40, 248, op(s.ac)) + SV.text(PM.X(248), PM.Y(ACf(248)) + 18, "AC", "lbl bd t3", { "text-anchor": "end", style: "opacity:" + s.ac });
  o += PM.rect(0, ACM, QM, PMn, "f3", { style: "opacity:" + 0.35 * s.prof }) + SV.text(PM.X(3), PM.Y(PMn) + 15, "Supernormal", "sm bd t3", { style: "opacity:" + s.prof + ";font-size:11px" }) + SV.text(PM.X(3), PM.Y(PMn) + 28, "profit", "sm bd t3", { style: "opacity:" + s.prof + ";font-size:11px" });
  o += `<g style="opacity:${s.qd}">` + PM.seg(QM, 0, QM, PMn, "gr") + PM.dot(QM, MCM, "dot4", 5) + PM.tx(QM, "Q₁") + SV.text(PM.X(QM), PM.Y(0) + 34, "(MC = MR)", "sm bd t4", { "text-anchor": "middle" }) + "</g>";
  o += `<g style="opacity:${s.pr}">` + PM.seg(0, PMn, QM, PMn, "gr") + PM.dot(QM, PMn, "dot1", 6) + PM.ty(PMn, "P₁") + "</g>";
  o += `<g style="opacity:${s.acq}">` + PM.seg(0, ACM, QM, ACM, "gr") + PM.dot(QM, ACM, "dot3", 5) + PM.ty(ACM, "AC₁") + "</g>";
  o += `<g style="opacity:${s.mcq}">` + PM.seg(0, MCM, QM, MCM, "gr") + PM.ty(MCM, "MC₁") + SV.text(PM.X(QM) + 8, PM.Y(10.4), "P > MC", "sm bd t2") + "</g>";
  o += `<g style="opacity:${s.prod}">` + PM.seg(QMIN, 0, QMIN, ACf(QMIN), "gr") + PM.dot(QMIN, ACf(QMIN), "dot3", 5) + PM.tx(QMIN, "Q at min AC") + "</g>";
  return o;
}
const MB = { ar: 0, mr: 0, mc: 0, ac: 0, qd: 0, pr: 0, acq: 0, mcq: 0, prof: 0, prod: 0 };
const wr = (t) => `<div style="margin-top:6px;opacity:.85;font-size:.9rem"><b>Write:</b> “${t}”</div>`;
Lib.stepper($("#stMono"), { w: 760, h: 400, label: "Building the monopoly efficiency chain", base: MB, tween: 700, draw: monoDraw, steps: [
  { cap: "<b>Point and Target.</b> Decide these before you draw anything. Point: monopolies are unlikely to be allocatively efficient. Target: show that price is above marginal cost." + wr("Monopolies are unlikely to be allocatively efficient. To show this, I need to show that price is above marginal cost."), s: {} },
  { cap: "<b>Step 1.</b> High barriers to entry mean the firm is the only seller, so it faces the whole market demand curve (AR). It must cut price to sell more, so MR is below AR." + wr("High barriers to entry mean the monopoly faces the whole market demand curve."), s: { ar: 1, mr: 1 } },
  { cap: "<b>Step 2.</b> The firm aims for profit maximisation, so it produces where MC = MR: output Q₁." + wr("It aims for profit maximisation, so it produces where MC = MR, at Q₁."), s: { ar: 1, mr: 1, mc: 1, qd: 1 } },
  { cap: "<b>Step 3.</b> Price comes from the AR curve, not from MR. Reading up from Q₁ to AR gives P₁." + wr("It reads its price off the AR curve at Q₁, giving P₁."), s: { ar: 1, mr: 1, mc: 1, qd: 1, pr: 1 } },
  { cap: "<b>Step 4.</b> Add AC. At Q₁, P₁ is above AC₁, so the firm earns supernormal profit (the shaded area)." + wr("P₁ is above AC₁, so the firm may earn supernormal profit."), s: { ar: 1, mr: 1, mc: 1, ac: 1, qd: 1, pr: 1, acq: 1, prof: 1 } },
  { cap: "<b>Link back.</b> Allocative efficiency needs P = MC. At Q₁, price is well above MC₁, so it is not achieved. Notice the paragraph has stayed on one diagram and ended on the target." + wr("Because P₁ is above MC₁, allocative efficiency is unlikely to be achieved."), s: { ar: 1, mr: 1, mc: 1, ac: 1, qd: 1, pr: 1, acq: 1, prof: 1, mcq: 1 } },
  { cap: "<b>New paragraph, new Point.</b> Productive efficiency is a different idea (lowest AC), so it gets its own paragraph and its own chain. Q₁ is to the left of the lowest point on AC, so cost per unit is not minimised." + wr("Monopolies are also unlikely to be productively efficient: output Q₁ is below the level where AC is lowest."), s: { ar: 0.35, mr: 0.35, mc: 1, ac: 1, qd: 1, pr: 0.35, acq: 0.35, prof: 0, mcq: 0, prod: 1 } },
] });

Lib.order($("#ord1"), { prompt: "<b>Question:</b> Analyse how a monopsony supermarket might affect its suppliers (6).", items: [
  "The supermarket buys most of the suppliers' output, so suppliers have few alternative buyers.",
  "It can pay a price below the competitive price.",
  "If that price falls below average cost, suppliers earn losses.",
  "Some suppliers leave the market.",
  "Suppliers are therefore likely to be worse off.",
], done: "Each step causes the next, and the last uses the words of the question." });
Lib.order($("#ord2"), { prompt: "<b>Question:</b> Analyse how economies of scale might affect a firm's competitiveness (6).", items: [
  "The firm expands output and buys materials in bulk.",
  "It receives a discount from suppliers.",
  "Cost per unit falls.",
  "It can cut price and keep profit per unit.",
  "It becomes more price competitive.",
], done: "Each step causes the next." });

Lib.classify($("#cl1"), { prompt: "Sort each sentence.", buckets: [{ label: "Point" }, { label: "Step in the chain" }, { label: "Detour (cut it)" }, { label: "Link back" }], items: [
  { text: "Supermarkets' buying power is likely to push some suppliers out of the market.", b: 0 },
  { text: "Suppliers have few other buyers, so supermarkets can pay below the competitive price.", b: 1 },
  { text: "If the price falls below average cost, suppliers make losses.", b: 1 },
  { text: "Perfect competition is allocatively efficient where P = MC.", b: 2 },
  { text: "Many suppliers are small, so they find it hard to absorb losses.", b: 1 },
  { text: "Consumers may also gain from lower shelf prices and more product variety.", b: 2 },
  { text: "Some suppliers are therefore likely to leave, so suppliers are likely to be worse off.", b: 3 },
], done: "The consumer point is good, but it is a different paragraph with its own Point." });

Lib.quiz($("#qz1"), { qs: [
  { q: "\"The firm sets MC = MR, so prices are high.\" What is missing?", opts: ["A definition", "The step reading price off the AR curve at that output", "An evaluation point", "A longer sentence"], a: 1, why: "MC = MR sets quantity. Price comes from AR at that quantity. The jump leaves out how the price is set." },
  { q: "The question asks about the effect on <b>consumers</b>. Which final sentence is best?", opts: ["The firm's profit rises.", "Costs fall for the supermarket.", "Shoppers could therefore pay lower prices.", "Suppliers may leave the market."], a: 2, why: "The last link has to name the stakeholder in the question." },
  { q: "A paragraph on monopsony suddenly says \"this achieves allocative efficiency where P = MC\". This is:", opts: ["A good extra point", "A detour into a different model", "Evaluation", "A link back"], a: 1, why: "The monopsony diagram has MCI and the supply curve. P = MC belongs to a different diagram, so it breaks the chain." },
  { q: "Which sentence is clearest?", opts: ["The firm gets a discount which lowers costs which means it can lower prices which makes it more competitive.", "The firm gets a bulk discount, so its cost per unit falls. It can then cut price and still earn the same profit per unit.", "Costs, prices and competitiveness are all affected.", "Economies of scale matter a lot for competition."], a: 1, why: "One cause and effect per sentence, and every step is stated." },
  { q: "Which evaluation sentence is strongest?", opts: ["It depends on the short run and the long run.", "There are many factors to consider.", "This is only likely if rivals can enter, because otherwise the firm could keep the savings as profit.", "However, other things might happen."], a: 2, why: "It tests one link, names the condition, and says why it matters." },
] });

/* Planning frame */
const PLANS = [
  { q: "Discuss whether monopolies are always inefficient (12)", p: "Point: Monopolies are unlikely to be allocatively efficient. Target: price above MC. Steps: barriers → whole market demand → MC = MR → price read off AR → P above MC → allocative inefficiency. Link back: so a monopoly is likely to be inefficient on this measure. Then: new paragraph on productive efficiency. Evaluation: a monopoly may use economies of scale to lower AC, and may invest profit in R&D." },
  { q: "Discuss the impact of a dominant buyer on suppliers (12)", p: "Point: Suppliers are likely to be worse off. Target: price below their costs. Steps: few other buyers → buyer pays on supply curve at MCI = MRP → price below competitive → below AC → losses → exit. Link back: suppliers worse off, and fewer of them. Evaluation: suppliers may switch buyers, and regulation may limit the power." },
  { q: "Discuss whether a market with two large firms is contestable (15)", p: "Point: The market may be contestable if sunk costs are low. Target: threat of entry disciplines the incumbents. Steps: low sunk costs → entrant can leave at little loss → hit-and-run entry possible → incumbents keep price near AC → no supernormal profit to attract entry. Link back: competitive outcome with few firms. Evaluation: strategic barriers, scarce resources and brand loyalty may weaken the threat." },
];
const fq = $("#fq"), fplan = $("#fplan");
PLANS.forEach((p, i) => fq.add(new Option(p.q, i)));
fq.onchange = () => { fplan.style.display = "none"; };
$("#fshow").onclick = () => { fplan.innerHTML = "<b class=\"h\">Sketch plan</b>" + PLANS[+fq.value].p; fplan.style.display = "block"; };
