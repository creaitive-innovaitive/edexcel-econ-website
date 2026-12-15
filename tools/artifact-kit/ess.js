const svgWrap = (P, inner) => `<svg viewBox="0 0 ${P.W} ${P.H}" role="img">${inner}</svg>`;
const wh = (x) => (x === undefined ? {} : x);

/* Monopsony: D = MRP = 20 - 0.1Q, S = AC of supply = 4 + 0.1Q, MCI = 4 + 0.2Q. Monopsony Q = 53.3, P = 9.33; competitive Q = 80, P = 12. */
function monopsony(el, o) {
  const P = Plot({ xmax: 160, ymax: 22, xl: o.xl, yl: o.yl, W: 640, H: 360 });
  const MRP = (q) => 20 - 0.1 * q, S = (q) => 4 + 0.1 * q, MCI = (q) => 4 + 0.2 * q;
  const Qm = 160 / 3, Pm = S(Qm), Mm = MRP(Qm);
  let s = P.axes();
  s += SV.poly([[P.X(Qm), P.Y(Mm)], [P.X(Qm), P.Y(Pm)], [P.X(80), P.Y(12)]], "f2");
  s += P.curve(MRP, "c1", 0, 160) + P.label(158, MRP(158) + 2.6, o.d, "lbl bd t1", "end");
  s += P.curve(S, "c3", 0, 160) + P.label(152, S(152) + 1.6, o.s, "lbl bd t3", "end");
  s += P.curve(MCI, "c4", 0, 80) + P.label(79, MCI(79) - 1.6, o.mci || "MCI", "lbl bd t4", "end");
  if (o.ac) s += P.seg(0, o.ac, 160, o.ac, "c2", { "stroke-dasharray": "6 5" }) + P.label(158, o.ac + 0.9, o.acl, "lbl bd t2", "end");
  s += P.seg(Qm, 0, Qm, Mm, "gr") + P.seg(0, Pm, Qm, Pm, "gr") + P.seg(0, 12, 80, 12, "gr") + P.seg(80, 0, 80, 12, "gr");
  s += P.dot(Qm, Mm, "dot4", 5) + P.dot(Qm, Pm, "dot3", 5) + P.dot(80, 12, "dot1", 5);
  s += P.ty(Pm, o.p1 || "P₁") + P.ty(12, o.pc || "Pc") + P.tx(Qm, o.q1 || "Q₁") + P.tx(80, o.qc || "Qc");
  s += SV.text(P.X(Qm) - 22, P.Y(Mm) + 7, (o.mci || "MCI") + " = " + (o.dshort || "MRP"), "sm bd t4", { "text-anchor": "end" }) + SV.text(P.X(Qm) + 24, P.Y(Pm) + 26, "DWL", "sm bd t2");
  el.innerHTML = svgWrap(P, s);
}

/* Natural monopoly: LRAC = 4 + 120/Q, MC = 4, AR = 24 - 0.1Q. Demand meets LRAC at Q = 194 while LRAC is still falling. */
function natural(el) {
  const P = Plot({ xmax: 250, ymax: 12, xl: "Quantity of rail services", yl: "Cost / price (£)", W: 640, H: 360 });
  const LR = (q) => 4 + 120 / q, AR = (q) => 24 - 0.1 * q;
  const Q1 = 194, Q2 = 97;
  let s = P.axes();
  s += P.curve(AR, "c1", 0, 240) + P.label(224, AR(224) + 0.4, "AR = D", "lbl bd t1");
  s += P.curve(LR, "c3", 11, 250) + P.label(42, LR(42) + 1.2, "LRAC", "lbl bd t3", "start");
  s += P.seg(0, 4, 250, 4, "c4") + P.label(245, 4.8, "MC", "lbl bd t4", "end");
  s += P.seg(Q1, 0, Q1, LR(Q1), "gr") + P.seg(0, LR(Q1), Q1, LR(Q1), "gr") + P.seg(Q2, 0, Q2, LR(Q2), "gr") + P.seg(0, LR(Q2), Q2, LR(Q2), "gr");
  s += P.dot(Q1, LR(Q1), "dot3", 6) + P.dot(Q2, LR(Q2), "dot2", 6);
  s += P.ty(LR(Q1), "£4.62") + P.ty(LR(Q2), "£5.24") + P.tx(Q1, "194") + P.tx(Q2, "97");
  s += SV.text(P.X(106), P.Y(2.9), "One firm, all 194: AC £4.62", "sm bd t3") + SV.circle(P.X(106) - 10, P.Y(2.9) - 4, 5, "dot3");
  s += SV.text(P.X(106), P.Y(1.5), "Two firms, 97 each: AC £5.24", "sm bd t2") + SV.circle(P.X(106) - 10, P.Y(1.5) - 4, 5, "dot2");
  el.innerHTML = svgWrap(P, s);
}

/* Third-degree price discrimination. MC = AC = 10. Adults AR = 36 - 0.2Q; young AR = 20 - 0.05Q; uniform price 16.6 at Q = 165. */
function discrim(el, o) {
  const MC = 10, adult = { ar: (q) => 36 - 0.2 * q, mr: (q) => 36 - 0.4 * q, q: 65, p: 23, x: 180, lab: o.a, qn: "R", pn: "G", below: true, k: 90, lx: 75 };
  const young = { ar: (q) => 20 - 0.05 * q, mr: (q) => 20 - 0.1 * q, q: 100, p: 15, x: 400, lab: o.b, qn: "S", pn: "H", k: 200, lx: 140 };
  const tot = { ar: (q) => (q <= 80 ? 36 - 0.2 * q : 23.2 - 0.04 * q), mr: (q) => (q <= 40 ? 36 - 0.4 * q : 23.2 - 0.08 * q), q: 165, p: 16.6, x: 400, lab: o.c, qn: "T", pn: "E", below: true, k: 260, lx: 140 };
  const panel = (m, xmax) => {
    const P = Plot({ xmax, ymax: 40, xl: "Quantity", yl: "Price (£)", W: 420, H: 340, l: 54, r: 20 });
    let s = P.axes() + SV.text(P.X(0) + 70, 24, m.lab, "lbl bd");
    s += P.rect(0, MC, m.q, m.p, "f3");
    s += P.curve(m.ar, "c1", 0, m.x) + P.label(Math.min(m.x, xmax) - 1, m.ar(Math.min(m.x, xmax) - 1) + 3, "AR", "lbl bd t1", "end");
    s += P.curve(m.mr, "c2", 0, m.k) + P.label(m.lx + 2, m.mr(m.lx) + 2, "MR", "lbl bd t2", "start");
    s += P.seg(0, MC, xmax, MC, "c4") + P.label(xmax - 1, m.below ? MC - 3.4 : MC + 1.8, "MC = AC", "lbl bd t4", "end");
    s += P.seg(m.q, 0, m.q, m.p, "gr") + P.seg(0, m.p, m.q, m.p, "gr") + P.dot(m.q, m.p, "dot1", 5) + P.dot(m.q, MC, "dot4", 4);
    s += P.ty(m.p, m.pn) + P.tx(m.q, m.qn);
    return `<svg viewBox="0 0 420 340" role="img">${s}</svg>`;
  };
  el.classList.add("dg3");
  el.innerHTML = panel(adult, 120) + panel(young, 300) + panel(tot, 260);
}

/* Economies of scale: LRAC = 6 + 0.00045 (Q - 150)^2 shaped as a U, movement down it. */
function lrac(el, o = {}) {
  const P = Plot({ xmax: 300, ymax: 16, xl: o.xl || "Output (phones)", yl: "Cost per unit (£)", W: 640, H: 340 });
  const f = (q) => 6 + 0.0004 * (q - 190) * (q - 190);
  let s = P.axes() + P.curve(f, "c3", 20, 290) + P.label(288, f(288) + 1.2, "LRAC", "lbl bd t3", "end");
  s += P.seg(70, 0, 70, f(70), "gr") + P.seg(0, f(70), 70, f(70), "gr") + P.seg(150, 0, 150, f(150), "gr") + P.seg(0, f(150), 150, f(150), "gr");
  s += P.dot(70, f(70), "dot2", 6) + P.dot(150, f(150), "dot3", 6);
  s += P.ty(f(70), "C₁") + P.ty(f(150), "C₂") + P.tx(70, "Q₁") + P.tx(150, "Q₂");
  s += SV.text(P.X(70) + 12, P.Y(f(70)) - 10, "Small output: high cost per unit", "sm bd t2") + SV.text(P.X(150) + 12, P.Y(3.8), "Bulk buying, fixed costs spread:", "sm bd t3") + SV.text(P.X(150) + 12, P.Y(3.8) + 14, "lower cost per unit", "sm bd t3");
  el.innerHTML = svgWrap(P, s);
}

/* Monopoly profit: AR = 24 - 0.1Q, MR = 24 - 0.2Q, MC = 4 + 0.05Q, AC = 4 + 0.025Q + 560/Q. MC = MR at Q = 80, P = 16, AC = 13. */
function monopoly(el, o = {}) {
  const P = Plot({ xmax: 250, ymax: 26, xl: o.xl || "Quantity of phones", yl: "Price / costs (£)", W: 640, H: 380 });
  const AR = (q) => 24 - 0.1 * q, MR = (q) => 24 - 0.2 * q, MC = (q) => 4 + 0.05 * q, AC = (q) => 4 + 0.025 * q + 560 / q;
  let s = P.axes() + P.rect(0, AC(80), 80, AR(80), "f3");
  s += P.curve(AR, "c1", 0, 240) + P.label(224, AR(224) + 1.2, "AR = D", "lbl bd t1");
  s += P.curve(MR, "c2", 0, 120) + P.label(122, 0.8, "MR", "lbl bd t2");
  s += P.curve(MC, "c4", 0, 248) + P.label(248, MC(248) + 1.6, "MC", "lbl bd t4", "end");
  s += P.curve(AC, "c3", 40, 248) + P.label(248, AC(248) - 2, o.acl || "AC", "lbl bd t3", "end");
  s += P.seg(80, 0, 80, AR(80), "gr") + P.seg(0, AR(80), 80, AR(80), "gr") + P.seg(0, AC(80), 80, AC(80), "gr") + P.seg(0, MC(80), 80, MC(80), "gr");
  s += P.dot(80, MC(80), "dot4", 5) + P.dot(80, AR(80), "dot1", 6) + P.dot(80, AC(80), "dot3", 5);
  s += P.ty(AR(80), "P") + P.ty(AC(80), "AC") + P.ty(MC(80), "MC") + P.tx(80, "Q");
  s += SV.text(P.X(3), P.Y(AR(80)) + 15, "Supernormal", "sm bd t3") + SV.text(P.X(3), P.Y(AR(80)) + 28, "profit", "sm bd t3");
  if (o.p2) { const q2 = 123.8, p2 = AR(q2); s += P.seg(q2, 0, q2, p2, "gr") + P.seg(0, p2, q2, p2, "gr") + P.dot(q2, p2, "dot2", 6) + P.ty(p2, "P₂") + P.tx(q2, "Q₂") + SV.text(P.X(q2) + 10, P.Y(p2) - 34, "AR = AC: normal profit", "sm bd t2"); }
  if (!o.noPMC) s += SV.text(P.X(3), P.Y(11.6), "P above MC:", "sm bd t2") + SV.text(P.X(3), P.Y(11.6) + 14, "allocatively inefficient", "sm bd t2");
  s += SV.text(P.X(80), P.Y(0) + 34, "(MC = MR)", "sm bd t4", { "text-anchor": "middle" });
  el.innerHTML = svgWrap(P, s);
}

/* Contestable market: AR = 24 - 0.1Q, MR = 24 - 0.2Q, MC = AC = 8. Profit-maximising price 16 at Q = 80; limit price = AC at Q = 160. */
function contest(el, o = {}) {
  const P = Plot({ xmax: 250, ymax: 26, xl: o.xl || "Quantity of coffees", yl: "Price / cost (£)", W: 640, H: 360 });
  const AR = (q) => 24 - 0.1 * q, MR = (q) => 24 - 0.2 * q;
  let s = P.axes() + (o.her ? "" : P.rect(0, 8, 80, 16, "f3"));
  s += P.curve(AR, "c1", 0, 240) + P.label(224, AR(224) + 1.2, "AR = D", "lbl bd t1");
  s += P.curve(MR, "c2", 0, 120) + P.label(122, 0.8, "MR", "lbl bd t2");
  s += P.seg(0, 8, 250, 8, "c4") + P.label(249, 9.4, "MC = AC", "lbl bd t4", "end");
  s += P.seg(80, 0, 80, 16, "gr") + P.seg(0, 16, 80, 16, "gr") + P.seg(160, 0, 160, 8, "gr");
  s += P.dot(80, 16, "dot1", 6) + P.dot(160, 8, "dot3", 6);
  s += P.ty(16, "P₁") + P.ty(8, "P₂ = AC") + P.tx(80, "Q₁") + P.tx(160, "Q₂");
  if (o.her) { s += SV.text(P.X(80) + 8, P.Y(16) - 6, "A", "lbl bd") + SV.text(P.X(80) - 16, P.Y(8) + 18, "B", "lbl bd"); el.innerHTML = svgWrap(P, s); return; }
  s += SV.text(P.X(3), P.Y(16) + 16, "Supernormal", "sm bd t3") + SV.text(P.X(3), P.Y(16) + 29, "profit", "sm bd t3");
  s += SV.text(P.X(160) + 10, P.Y(8) - 50, "Threat of entry pushes price to P₂:", "sm bd t3") + SV.text(P.X(160) + 10, P.Y(8) - 36, "only normal profit", "sm bd t3");
  el.innerHTML = svgWrap(P, s);
}

/* Her second diagram: AR, MR and a fall in MC = AC from 12 to 6. Q1 = 60, P1 = 18; Q2 = 90, P2 = 15. */
function costfall(el) {
  const P = Plot({ xmax: 250, ymax: 26, xl: "Quantity", yl: "Price / cost (£)", W: 640, H: 360 });
  const AR = (q) => 24 - 0.1 * q, MR = (q) => 24 - 0.2 * q;
  let s = P.axes() + P.curve(AR, "c1", 0, 240) + P.label(238, AR(238) + 1, "AR", "lbl bd t1", "end") + P.curve(MR, "c2", 0, 120) + P.label(122, 0.8, "MR", "lbl bd t2");
  s += P.seg(0, 12, 250, 12, "c4") + P.label(249, 13, "MC₁ = AC₁", "lbl bd t4", "end") + P.seg(0, 6, 250, 6, "c3") + P.label(249, 7, "MC₂ = AC₂", "lbl bd t3", "end");
  s += P.seg(60, 0, 60, 18, "gr") + P.seg(0, 18, 60, 18, "gr") + P.seg(90, 0, 90, 15, "gr") + P.seg(0, 15, 90, 15, "gr");
  s += P.dot(60, 18, "dot1", 5) + P.dot(90, 15, "dot1", 5) + P.ty(18, "P₁") + P.ty(15, "P₂") + P.tx(60, "Q₁") + P.tx(90, "Q₂");
  el.innerHTML = svgWrap(P, s);
}

/* Kinked demand: elastic AR = 18 - 0.03Q above the kink, inelastic AR = 25 - 0.1Q below. Kink at Q = 100, P = 15. MR gap 12 to 5; MC = 2 + 0.07Q crosses the gap at 9. */
function kinked(el) {
  const P = Plot({ xmax: 200, ymax: 20, xl: "Quantity", yl: "Price (£)", W: 640, H: 360 });
  const A1 = (q) => 18 - 0.03 * q, A2 = (q) => 25 - 0.1 * q, M1 = (q) => 18 - 0.06 * q, M2 = (q) => 25 - 0.2 * q, MC = (q) => 2 + 0.07 * q;
  let s = P.axes() + P.curve(A1, "c1", 0, 100) + P.curve(A2, "c1", 100, 200) + P.label(198, A2(198) + 1, "AR", "lbl bd t1", "end");
  s += P.curve(M1, "c2", 0, 100) + P.seg(100, 12, 100, 5, "c2", { "stroke-dasharray": "4 4" }) + P.curve(M2, "c2", 100, 125) + P.label(126, 0.8, "MR", "lbl bd t2");
  s += P.curve(MC, "c4", 0, 200) + P.label(196, MC(196) - 1.4, "MC", "lbl bd t4", "end");
  s += P.seg(0, 15, 100, 15, "gr") + P.seg(100, 0, 100, 15, "gr") + P.dot(100, 15, "dot1", 6) + P.ty(15, "P*") + P.tx(100, "Q*");
  s += SV.text(P.X(8), P.Y(19.3), "Price rise: rivals do not follow (elastic)", "sm bd t1") + SV.text(P.X(128), P.Y(3.4), "Price cut: rivals match (inelastic)", "sm bd t1");
  s += SV.text(P.X(128), P.Y(1.8), "MR gap: MC can shift, P* stays", "sm bd t2");
  el.innerHTML = svgWrap(P, s);
}

/* Labour market. Supply W = 3Q - 100 (steep), MRP1 = 110 - Q, MRP2 = 170 - Q. */
function labInelastic(el) {
  const P = Plot({ xmax: 150, ymax: 150, xl: "Number of software engineers", yl: "Wage", W: 640, H: 360 });
  const S = (q) => 3 * q - 100, D1 = (q) => 110 - q, D2 = (q) => 170 - q;
  const Q1 = 52.5, W1 = D1(Q1), Q2 = 67.5, W2 = D2(Q2), Qd = 170 - W1;
  let s = P.axes() + P.curve(S, "c3", 37, 82) + P.label(83, 146, "S", "lbl bd t3", "start");
  s += P.curve(D1, "c1", 0, 110) + P.label(114, 8, "MRP₁", "lbl bd t1", "start") + P.curve(D2, "c4", 25, 150) + P.label(140, 18, "MRP₂", "lbl bd t4", "end");
  s += P.seg(0, W1, Qd, W1, "gr") + P.seg(Qd, 0, Qd, W1, "gr") + P.seg(0, W2, Q2, W2, "gr") + P.seg(Q1, 0, Q1, W1, "gr") + P.seg(Q2, 0, Q2, W2, "gr");
  s += P.dot(Q1, W1, "dot1", 5) + P.dot(Q2, W2, "dot4", 5) + P.dot(Qd, W1, "dot2", 5);
  s += P.ty(W1, "W₁") + P.ty(W2, "W₂") + P.tx(Q1, "Q₁") + P.tx(Q2, "Q₂") + P.tx(Qd, "Qd");
  s += SV.text(P.X(70), P.Y(W1) + 16, "Shortage at W₁", "sm bd t2");
  el.innerHTML = svgWrap(P, s);
}

/* S1 W = Q, S2 W = Q - 40, D = 140 - Q. */
function labShift(el) {
  const P = Plot({ xmax: 150, ymax: 150, xl: "Number of software engineers", yl: "Wage", W: 640, H: 360 });
  let s = P.axes() + P.curve((q) => 140 - q, "c1", 0, 140) + P.label(6, 140, "D = MRP", "lbl bd t1", "start");
  s += P.curve((q) => q, "c3", 10, 130) + P.label(128, 134, "S₁", "lbl bd t3", "end") + P.curve((q) => q - 40, "c4", 50, 150) + P.label(148, 114, "S₂", "lbl bd t4", "end");
  s += P.seg(0, 70, 70, 70, "gr") + P.seg(70, 0, 70, 70, "gr") + P.seg(0, 50, 90, 50, "gr") + P.seg(90, 0, 90, 50, "gr");
  s += P.dot(70, 70, "dot1", 5) + P.dot(90, 50, "dot4", 5) + P.ty(70, "W₁") + P.ty(50, "W₂") + P.tx(70, "Q₁") + P.tx(90, "Q₂");
  el.innerHTML = svgWrap(P, s);
}

/* Her first diagram: two steep supply curves, two MRP curves. */
function herLabour(el) {
  const P = Plot({ xmax: 150, ymax: 150, xl: "Q", yl: "Wage", W: 640, H: 360 });
  const S1 = (q) => 8 * q - 320, S2 = (q) => 8 * q - 640, D1 = (q) => 130 - q, D2 = (q) => 175 - q;
  const Q1 = 50, Q2 = 55, Q3 = 85, W1 = 80, W2 = 120;
  let s = P.axes() + P.curve(S1, "c3", 41, 58) + P.label(58, 146, "SL1", "lbl bd t3", "start") + P.curve(S2, "c3", 81, 98) + P.label(98, 146, "SL2", "lbl bd t3", "start");
  s += P.curve(D1, "c1", 15, 125) + P.label(126, 6, "MRP1", "lbl bd t1", "start") + P.curve(D2, "c4", 30, 145) + P.label(140, 18, "MRP2", "lbl bd t4", "end");
  s += P.seg(0, W1, Q3 + 5, W1, "gr") + P.seg(0, W2, Q2, W2, "gr") + P.seg(Q1, 0, Q1, W1, "gr") + P.seg(Q2, 0, Q2, W2, "gr") + P.seg(Q3 + 5, 0, Q3 + 5, W1, "gr");
  s += P.ty(W1, "W1") + P.ty(W2, "W2") + P.tx(Q1 - 3, "Q1") + P.tx(Q2 + 3, "Q2") + P.tx(Q3 + 5, "Q3");
  el.innerHTML = svgWrap(P, s);
}

/* Her second diagram: two backward-bending curves, Q = qmax - k (W - 80)^2. */
function herBackward(el) {
  const P = Plot({ xmax: 150, ymax: 150, xl: "Q", yl: "Wage", W: 640, H: 360 });
  const bend = (qmax, c) => SV.path(ptsPath(Array.from({ length: 61 }, (_, i) => { const w = 15 + i * 2; return [P.X(qmax - 0.012 * (w - 75) ** 2), P.Y(w)]; })), c);
  const q = (qmax, w) => qmax - 0.012 * (w - 75) ** 2;
  const W1 = 65, W2 = 110, Q1 = q(80, W1), Q2 = q(80, W2), Q3 = q(120, W2);
  let s = P.axes() + bend(80, "c3") + bend(120, "c4") + P.label(36, 138, "SL1", "lbl bd t3", "start") + P.label(76, 138, "SL2", "lbl bd t4", "start");
  s += P.seg(0, W1, Q1, W1, "gr") + P.seg(0, W2, Q3, W2, "gr") + P.seg(Q1, 0, Q1, W1, "gr") + P.seg(Q2, 0, Q2, W2, "gr") + P.seg(Q3, 0, Q3, W2, "gr");
  s += P.ty(W1, "W1") + P.ty(W2, "W2") + P.tx(Q2 - 2, "Q2") + P.tx(Q1 + 3, "Q1") + P.tx(Q3, "Q3");
  s += SV.text(P.X(8), P.Y(100), "income effect >", "sm bd") + SV.text(P.X(8), P.Y(92), "substitution effect", "sm bd");
  s += SV.text(P.X(8), P.Y(52), "substitution effect >", "sm bd") + SV.text(P.X(8), P.Y(44), "income effect", "sm bd");
  el.innerHTML = svgWrap(P, s);
}

const DG = {
  labInelastic, labShift, herLabour, herBackward,
  mono1: (el) => monopsony(el, { d: "D = MRP", s: "S = AC of supply", xl: "Quantity of food supplied", yl: "Price paid to suppliers (£)" }),
  mono2: (el) => monopsony(el, { d: "D = MRP", s: "S = AC of supply", xl: "Quantity of books bought", yl: "Price paid to publishers (£)", ac: 10.6, acl: "Publisher's AC" }),
  nat: natural,
  pd: (el) => discrim(el, { a: "Adults (A): inelastic", b: "Young persons (B): elastic", c: "Total market (C): one price" }),
  lrac: (el) => lrac(el), monopoly, contest: (el) => contest(el),
  contestF: (el) => contest(el, { xl: "Quantity of perfume (bottles)" }),
  herMonopsony: (el) => monopsony(el, { d: "D = MRP", s: "S = AC", mci: "MC", dshort: "MRP", p1: "P₁", pc: "Pe", q1: "Q₁", qc: "Qe", xl: "Quantity", yl: "Price (£)" }),
  herMonopsony2: (el) => monopsony(el, { d: "D", s: "S = AC", mci: "MC", dshort: "D", p1: "P₁", pc: "Pe", q1: "Q₁", qc: "Qe", xl: "Quantity of books", yl: "Price (£)" }),
  herCostfall: costfall,
  herMonopolyApple: (el) => monopoly(el, { acl: "LRAC", noPMC: true }),
  herCoffee: (el) => monopoly(el, { xl: "Quantity", p2: true, noPMC: true }),
  herFrag: (el) => contest(el, { xl: "Quantity", her: true }),
  kinked,
  lracF: (el) => lrac(el, { xl: "Output (bottles)" }),
};
document.querySelectorAll("[data-dg]").forEach((el) => DG[el.dataset.dg](el));
