const PG = Plot({ xmax: 110, ymax: 125, xl: "Quantity", yl: "Price / costs and benefits (£)" });
const MPB = (q) => 90 - 0.8 * q, MPC = (q) => 10 + 0.8 * q;
const mark = (q, p, qn, pn, cls = "dot1") => PG.guide(q, p) + PG.dot(q, p, cls) + PG.tx(q, qn) + PG.ty(p, pn);
const tag = (x, y, txt, cls, anchor = "start") => PG.label(x, y, txt, cls, anchor);
const tri = (pts, cls) => SV.poly(pts.map(([q, p]) => [PG.X(q), PG.Y(p)]), cls);

/* ---------- corrective tax: external cost 24, tax t ---------- */
const EXT = 24, QOPT = (80 - EXT) / 1.6;
function taxPic(t) {
  const q = (80 - t) / 1.6, p = MPB(q);
  let o = PG.axes();
  if (Math.abs(q - QOPT) > 0.3) o += tri([[QOPT, MPB(QOPT)], [q, MPC(q) + EXT], [q, p]], "f2");
  o += PG.curve(MPB, "c1") + PG.curve(MPC, "c3") + PG.curve((x) => MPC(x) + EXT, "c2")
    + tag(96, MPB(96) + 8, "MPB = MSB", "lbl bd t1") + tag(96, MPC(96) - 8, "MPC", "lbl bd t3") + tag(84, MPC(84) + EXT + 6, "MSC", "lbl bd t2", "end");
  if (t > 0) o += PG.curve((x) => MPC(x) + t, "c4 dash") + tag(60, MPC(60) + t - 9, "MPC + tax", "lbl bd t4");
  o += mark(q, p, t ? "Q2" : "Q1", t ? "P2" : "P1", "dot4");
  if (t >= 10) o += mark(50, MPB(50), "Q1", "P1");
  return o;
}
$("#taxStatic").innerHTML = taxPic(EXT);

/* ---------- subsidy for an external benefit ---------- */
$("#subStatic").innerHTML = PG.axes() + PG.curve(MPB, "c1") + PG.curve((x) => MPB(x) + EXT, "c4") + PG.curve(MPC, "c3") + PG.curve((x) => MPC(x) - EXT, "c3 dash")
  + tag(96, MPB(96) - 8, "MPB", "lbl bd t1", "end") + tag(12, MPB(12) + EXT + 6, "MSB", "lbl bd t4") + tag(96, MPC(96) + 8, "MPC = MSC", "lbl bd t3", "end") + tag(45, MPC(45) - EXT - 9, "MPC − subsidy", "lbl bd t3")
  + mark(50, 50, "Q1", "P1") + mark(65, MPB(65), "Q2", "P2", "dot4");

/* ---------- price controls ---------- */
function ctrlPic(type, price, op = 1) {
  const qd = Math.max(0, (90 - price) / 0.8), qs = Math.max(0, (price - 10) / 0.8);
  const binds = type === "max" ? price < 50 : price > 50;
  let o = PG.axes() + PG.curve(MPB, "c1") + PG.curve(MPC, "c3") + tag(100, MPB(100) + 8, "D", "lbl bd t1") + tag(100, MPC(100) - 8, "S", "lbl bd t3") + mark(50, 50, "Qe", binds && Math.abs(price - 50) < 7 ? "" : "Pe");
  if (op <= 0) return o;
  let g = PG.seg(0, price, 108, price, "c4") + tag(108, price + 6, type === "max" ? "maximum price" : "minimum price", "lbl bd t4", "end") + PG.ty(price, "£" + price);
  if (binds) {
    g += PG.dot(qd, price, "dot2", 5) + PG.dot(qs, price, "dot2", 5) + PG.seg(Math.min(qd, qs), price, Math.max(qd, qs), price, "c2")
      + PG.guide(qd, price) + PG.guide(qs, price) + (Math.abs(price - 50) < 6 ? "" : PG.tx(qd, "Qd") + PG.tx(qs, "Qs"))
      + SV.text(PG.X(50), PG.Y(price) + (type === "max" ? 20 : -10), qd > qs ? "excess demand" : "excess supply", "lbl bd t2", { "text-anchor": "middle" });
  }
  return o + `<g opacity="${op}">` + g + "</g>";
}
$("#maxStatic").innerHTML = ctrlPic("max", 34);
$("#minStatic").innerHTML = ctrlPic("min", 66);

/* ---------- permits: vertical supply at the cap ---------- */
const PP = Plot({ xmax: 110, ymax: 110, xl: "Quantity of permits (emissions)", yl: "Permit price (£)" });
function permitPic(cap, op = 1) {
  const price = (c) => 100 - c;
  let o = PP.axes() + PP.curve((x) => 100 - x, "c1") + PP.label(92, 14, "Demand") + PP.seg(70, 0, 70, 100, "c3") + PP.label(70, 102, "S1 (cap)", "lbl bd t3")
    + PP.guide(70, 30) + PP.dot(70, 30) + PP.ty(30, "P1") + PP.tx(70, "Cap 1");
  if (cap < 69) o += `<g opacity="${op}">` + PP.seg(cap, 0, cap, 100, "c4") + PP.label(cap, 102, "S2", "lbl bd t4") + PP.guide(cap, price(cap)) + PP.dot(cap, price(cap), "dot4") + PP.ty(Math.round(price(cap)), "P2") + PP.tx(cap, "Cap 2") + "</g>";
  return o;
}
$("#permitStatic").innerHTML = permitPic(45);

/* ---------- watch ---------- */
Lib.stepper($("#stA"), { w: 760, h: 400, label: "Effects of a maximum price", base: { p: 50, on: 0 }, draw: (s) => ctrlPic("max", Math.round(s.p), s.on), steps: [
  { cap: "The market clears at £50.", s: {} },
  { cap: "A maximum price of £70 is <b>above</b> equilibrium, so it has <b>no effect</b>: the market price stays at £50.", s: { p: 70, on: 1 } },
  { cap: "A ceiling of £34 <b>binds</b>. Demand extends to 70 and supply contracts to 30: <b>excess demand</b> of 40.", s: { p: 34, on: 1 } },
  { cap: "A tighter ceiling of £26 widens the shortage. Queues, rationing or illegal markets may follow.", s: { p: 26, on: 1 } },
] });
Lib.stepper($("#stB"), { w: 760, h: 400, label: "Reducing the pollution cap", base: { c: 70, on: 0 }, draw: (s) => permitPic(s.c, s.on), steps: [
  { cap: "The government issues permits up to the cap. Supply is fixed (vertical) and the demand from polluting firms sets the price P1.", s: {} },
  { cap: "The cap is cut. Supply of permits shifts left.", s: { c: 57, on: 1 } },
  { cap: "With fewer permits the price rises to P2. Cleaning up becomes cheaper than buying permits for more firms.", s: { c: 45, on: 1 } },
  { cap: "A tighter cap again: total emissions fall with it, and the incentive to invest in cleaner technology grows.", s: { c: 30, on: 1 } },
] });

/* ---------- explore: corrective tax ---------- */
function optLab(t) {
  const q = (80 - t) / 1.6, loss = 0.8 * (q - QOPT) ** 2;
  $("#optSvg").innerHTML = taxPic(t);
  $("#optOut").innerHTML = `Tax £${t}: output <b>${Lib.fmtN(q, 1)}</b>, revenue £${Math.round(t * q)}, welfare loss <b>£${Math.round(loss)}</b>. `
    + (t === EXT ? "The tax matches the external cost: the market is at the social optimum."
      : t < EXT ? "Output is still too high." : t < 2 * EXT ? "Output is now too low, though welfare is better than with no tax." : t === 2 * EXT ? "The loss is as large as with no tax." : "Government failure: welfare is worse than with no tax at all.");
}
Lib.slider($("#slTax"), { id: "ctax", label: "Tax per unit ", min: 0, max: 60, step: 2, value: 8, fmt: (v) => "£" + v, onInput: optLab });

/* ---------- explore: price control ---------- */
const CT = { type: "max", p: 34 };
function ctrlLab() {
  const qd = (90 - CT.p) / 0.8, qs = (CT.p - 10) / 0.8, binds = CT.type === "max" ? CT.p < 50 : CT.p > 50, gapQ = Math.abs(qd - qs);
  $("#ctrlSvg").innerHTML = ctrlPic(CT.type, CT.p);
  $("#ctrlOut").innerHTML = !binds ? `The ${CT.type === "max" ? "maximum" : "minimum"} price is not binding: the market stays at £50 and 50 units.`
    : CT.type === "max" ? `Shortage of <b>${Lib.fmtN(gapQ, 1)}</b> units. Only <b>${Lib.fmtN(qs, 1)}</b> are traded.`
      : `Surplus of <b>${Lib.fmtN(gapQ, 1)}</b> units. Consumers buy ${Lib.fmtN(qd, 1)}. Buying the surplus would cost the government <b>£${Math.round(gapQ * CT.p).toLocaleString("en-GB")}</b>.`;
  $$("#ctrlBtns button").forEach((b) => b.classList.toggle("pri", b.dataset.k === CT.type));
}
const ctrlSl = Lib.slider($("#slCtrl"), { id: "cprice", label: "Controlled price ", min: 20, max: 80, step: 2, value: 34, fmt: (v) => "£" + v, onInput: (v) => { CT.p = v; ctrlLab(); } });
[["max", "Maximum price"], ["min", "Minimum price"]].forEach(([k, t]) => {
  const b = document.createElement("button"); b.className = "b"; b.type = "button"; b.dataset.k = k; b.textContent = t;
  b.onclick = () => { CT.type = k; ctrlSl.set(k === "max" ? 34 : 66); }; $("#ctrlBtns").appendChild(b);
});
ctrlLab();

/* ---------- practise ---------- */
Lib.classify($("#cl1"), { prompt: "Sort each action.", buckets: [{ label: "Tax or subsidy" }, { label: "Price control" }, { label: "Permits" }, { label: "State provision" }, { label: "Information" }, { label: "Regulation" }], items: [
  { text: "A duty on each litre of fuel", b: 0 }, { text: "A payment to makers of heat pumps", b: 0 },
  { text: "A legal ceiling on rents", b: 1 }, { text: "A floor price per unit of alcohol", b: 1 },
  { text: "A cap on emissions that firms can trade within", b: 2 },
  { text: "Tax-funded flood defences", b: 3 }, { text: "Tax-funded street lighting", b: 3 },
  { text: "Calorie labels on menus", b: 4 }, { text: "A public health advertising campaign", b: 4 },
  { text: "A ban on smoking indoors at work", b: 5 }, { text: "A legal limit on factory discharges", b: 5 },
] });
Lib.classify($("#cl2"), { prompt: "What is the main cause?", buckets: [{ label: "Distorted price signals" }, { label: "Unintended consequences" }, { label: "Administrative costs" }, { label: "Information gaps" }], items: [
  { text: "A guaranteed price leaves farmers growing food nobody buys", b: 0 }, { text: "A rent cap hides the signal to build more homes", b: 0 },
  { text: "A bag charge leads shoppers to buy more heavy-duty bin liners", b: 1 }, { text: "A high duty encourages smuggling", b: 1 },
  { text: "Running a grant scheme costs more than the grants achieve", b: 2 }, { text: "Hundreds of inspectors are needed to police a minor rule", b: 2 },
  { text: "A tax is set far too high because the damage was overestimated", b: 3 }, { text: "Too many permits are issued because firms' emissions were misjudged", b: 3 },
] });
Lib.match($("#m1"), { prompt: "Match each problem to the policy that targets it most directly.", pairs: [
  ["Pollution above the social optimum", "A tax equal to the external cost"],
  ["A vaccine is under-consumed", "A subsidy to lower its price"],
  ["A public good is missing", "Tax-funded state provision"],
  ["Buyers do not know energy running costs", "Compulsory efficiency labels"],
  ["A highly toxic chemical is being released", "An outright legal ban"],
] });
Lib.order($("#o1"), { prompt: "Order the chain of reasoning.", items: [
  "The government sets a maximum rent below equilibrium",
  "Quantity demanded extends and quantity supplied contracts",
  "Excess demand for rented homes appears",
  "Landlords withdraw property and cut maintenance",
  "Newcomers face queues or informal payments",
  "Net welfare may fall: government failure",
], done: "Remember to weigh this against the gain to sitting tenants." });
Lib.calc($("#ca1"), { qs: [
  { q: "A £3 specific tax reduces sales to 4,000 units. Calculate tax revenue.", a: 12000, unit: "£", sol: "£3 × 4,000 = <b>£12,000</b>" },
  { q: "A £5 subsidy raises sales from 900 to 1,200 units. Calculate the total cost of the subsidy.", a: 6000, unit: "£", hint: "Use the new quantity.", sol: "£5 × 1,200 = <b>£6,000</b>" },
  { q: "Qd = 200 − 4P and Qs = 6P. A maximum price of £15 is set. Calculate the excess demand.", a: 50, unit: "units", sol: "Qd = 200 − 60 = 140. Qs = 90. Excess demand = <b>50</b>" },
  { q: "In the same market a minimum price of £25 is set. Calculate the excess supply.", a: 50, unit: "units", sol: "Qd = 200 − 100 = 100. Qs = 150. Excess supply = <b>50</b>" },
  { q: "The government buys that surplus at the minimum price. Calculate the cost.", a: 1250, unit: "£", sol: "50 × £25 = <b>£1,250</b>" },
] });
Lib.quiz($("#qz1"), { qs: [
  { q: "To remove the welfare loss from an external cost, a tax should equal:", opts: ["The price", "The marginal external cost at the optimum", "Total private cost", "Zero"], a: 1, why: "This internalises the externality." },
  { q: "An effective maximum price is set:", opts: ["Above equilibrium", "Below equilibrium", "At equilibrium", "At zero only"], a: 1, why: "Otherwise it does not bind." },
  { q: "A binding minimum price is likely to cause:", opts: ["Excess demand", "Excess supply", "Lower prices", "A missing market"], a: 1, why: "Quantity supplied exceeds demanded." },
  { q: "Under tradable permits, reducing the cap is likely to:", opts: ["Cut the permit price", "Raise the permit price", "Raise total emissions", "End trade"], a: 1, why: "Permits become scarcer." },
  { q: "Which is most suited to a public good?", opts: ["A maximum price", "State provision", "Permits", "An ad valorem tax"], a: 1, why: "It overcomes free riding." },
  { q: "Government failure is:", opts: ["Any government spending", "Intervention that results in a net welfare loss", "A market with no firms", "Losing an election"], a: 1, why: "Costs outweigh benefits." },
  { q: "A policy that causes smuggling shows:", opts: ["Unintended consequences", "Symmetric information", "Consumer surplus", "A public good"], a: 0, why: "Behaviour changed in an unplanned way." },
  { q: "A tax on a good with very inelastic demand mainly:", opts: ["Cuts quantity sharply", "Raises revenue with a small fall in quantity", "Lowers price", "Raises supply"], a: 1, why: "Buyers respond little." },
  { q: "Provision of information mainly targets:", opts: ["Information gaps", "Non-rivalry", "Economies of scale", "Excess supply"], a: 0, why: "It helps people decide with better knowledge." },
] });
Lib.cards($("#fc1"), { cards: [
  ["Indirect tax", "A tax on spending that raises producers' costs."],
  ["Specific tax", "A fixed amount per unit."],
  ["Ad valorem tax", "A percentage of price."],
  ["Internalise an externality", "Make decision makers take external costs or benefits into account."],
  ["Subsidy", "A government payment that lowers costs and encourages output."],
  ["Maximum price", "A legal ceiling that binds when set below equilibrium."],
  ["Minimum price", "A legal floor that binds when set above equilibrium."],
  ["Tradable pollution permits", "Rights to emit, limited by a cap, that firms can buy and sell."],
  ["Cap", "The limit on total emissions under a permit scheme."],
  ["State provision", "Goods or services funded by the government."],
  ["Regulation", "Legal rules that control behaviour, with penalties."],
  ["Government failure", "Intervention that results in a net welfare loss."],
  ["Distorted price signals", "Prices no longer reflect demand and supply."],
  ["Unintended consequences", "Unplanned effects of a policy."],
  ["Administrative costs", "The costs of running and enforcing a policy."],
] });
