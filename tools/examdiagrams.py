"""Static SVG diagrams for the model answers. One entry per (page, question number) in DIAGRAMS.

tools/exam.py calls figure() for each "D:" line; running this file puts the diagrams into the existing kit pages."""
import re, pathlib

W, H, L, R, T, B = 360, 290, 40, 50, 30, 38


class Panel:
    """A pair of axes with both scales running 0 to 10."""

    def __init__(self, title="", y="Price", x="Quantity", axes=True):
        self.fills, self.marks, self.title = [], [], title
        if axes:
            self.seg((0, 10.3), (0, 0), "ax"); self.seg((0, 0), (10.3, 0), "ax")
            self.label((0, 10.3), y, "sm", "start", 6, -2)
            self.label((10.3, 0), x, "sm", "end", 0, 30)

    def xy(self, p):
        return round(L + p[0] / 10.5 * (W - L - R), 1), round(H - B - p[1] / 10.5 * (H - T - B), 1)

    def label(self, p, text, cls="lbl", anchor="start", dx=0, dy=0):
        x, y = self.xy(p)
        self.marks.append(f'<text class="{cls}" x="{x + dx}" y="{y + dy}" text-anchor="{anchor}">{text}</text>')

    def seg(self, a, b, cls):
        (x1, y1), (x2, y2) = self.xy(a), self.xy(b)
        (self.fills if cls.startswith("gr") else self.marks).append(f'<line class="{cls}" x1="{x1}" y1="{y1}" x2="{x2}" y2="{y2}"/>')

    def curve(self, f, cls, name="", x0=0.3, x1=9.7, at="end"):
        pts = []
        for i in range(121):
            x = x0 + (x1 - x0) * i / 120
            y = f(x)
            if 0 <= y <= 10.2: pts.append((x, y))
        d = " ".join(("L" if i else "M") + "%s %s" % self.xy(p) for i, p in enumerate(pts))
        self.marks.append(f'<path class="{cls}" d="{d}"/>')
        if name:
            p = pts[-1] if at == "end" else pts[0]
            self.label(p, name, "lbl bd", "start" if at == "end" else "end", 4 if at == "end" else -3, 4)

    def vline(self, x, cls, name, top=9.6):
        self.seg((x, 0), (x, top), cls); self.label((x, top), name, "lbl bd", "middle", 0, -5)

    def guide(self, p, y="", x="", dot=True):
        """Dashed lines from a point to the axes, labelled on the axes."""
        px, py = p
        if y is not None:
            self.seg((0, py), p, "gr dash")
            if y: self.label((0, py), y, "sm", "end", -4, 4)
        if x is not None:
            self.seg((px, 0), p, "gr dash")
            if x: self.label((px, 0), x, "sm", "middle", 0, 14)
        if dot:
            cx, cy = self.xy(p)
            self.marks.append(f'<circle cx="{cx}" cy="{cy}" r="3"/>')

    def area(self, pts, cls, name="", at=None):
        d = " ".join("%s,%s" % self.xy(p) for p in pts)
        self.fills.insert(0, f'<polygon class="{cls}" points="{d}"/>')
        if name: self.label(at or (sum(p[0] for p in pts) / len(pts), sum(p[1] for p in pts) / len(pts)), name, "sm", "middle", 0, 4)

    def arrow(self, a, b):
        (x1, y1), (x2, y2) = self.xy(a), self.xy(b)
        n = ((x2 - x1) ** 2 + (y2 - y1) ** 2) ** 0.5
        ux, uy = (x2 - x1) / n, (y2 - y1) / n
        head = f"{x2},{y2} {x2 - 8 * ux - 4 * uy:.1f},{y2 - 8 * uy + 4 * ux:.1f} {x2 - 8 * ux + 4 * uy:.1f},{y2 - 8 * uy - 4 * ux:.1f}"
        self.marks.append(f'<line class="ax" x1="{x1}" y1="{y1}" x2="{x2}" y2="{y2}"/><polygon points="{head}" fill="currentColor"/>')

    def svg(self, alt):
        title = f'<text class="lbl bd" x="{W / 2}" y="12" text-anchor="middle">{self.title}</text>' if self.title else ""
        return f'<svg viewBox="0 0 {W} {H}" role="img" aria-label="{alt}">{title}{"".join(self.fills + self.marks)}</svg>'


def meet(f, g, lo=0.3, hi=10):
    for _ in range(60):
        m = (lo + hi) / 2
        if (f(lo) - g(lo)) * (f(m) - g(m)) <= 0: hi = m
        else: lo = m
    return lo, f(lo)


def line(c, m):
    return lambda x: c + m * x


D, S = line(10, -1), line(0, 1)
AC = lambda q: 12 / q + 4 - 0.8 * q + 0.07 * q * q
MC = lambda q: 4 - 1.6 * q + 0.21 * q * q
AVC = lambda q: 4 - 0.8 * q + 0.07 * q * q


# ---- macro ----

def adas(shift, lras=(), ad=(10,), sras=(0,), title="", extra=None):
    """ad and sras are intercepts: AD is y = a - x, SRAS is y = c + x. lras is positions of vertical curves."""
    p = Panel(title, "Price level", "Real GDP")
    for i, a in enumerate(ad):
        p.curve(line(a, -1), "c1" if not i else "c1 dash", f"AD{i + 1}" if len(ad) > 1 else "AD", max(0.6, a - 9.5), min(9.6, a - 0.6))
    for i, c in enumerate(sras):
        p.curve(line(c, 1), "c3" if not i else "c3 dash", f"SRAS{i + 1}" if len(sras) > 1 else "SRAS", max(0.6, 0.6 - c), min(9.3, 9.5 - c))
    for i, x in enumerate(lras):
        p.vline(x, "c2" if not i else "c2 dash", f"LRAS{i + 1}" if len(lras) > 1 else "LRAS")
    if shift == "ad":
        pts = [meet(line(a, -1), line(sras[0], 1), 0, 10) for a in ad]
    elif shift == "sras":
        pts = [meet(line(ad[0], -1), line(c, 1), 0, 10) for c in sras]
    else:
        pts = [(x, ad[min(i, len(ad) - 1)] - x) for i, x in enumerate(lras)]
    for i, pt in enumerate(pts, 1):
        p.guide(pt, f"P{i}", f"Y{i}")
    if extra: extra(p)
    return p


def near_capacity():
    p = Panel("", "Price level", "Real GDP")
    f = lambda x: 2 + 1.1 * max(0, x - 3.5) ** 2 / (9 - x) if x < 8.99 else 99
    p.curve(f, "c3", "SRAS", 0.4, 8.9)
    for i, a in enumerate((9.5, 12.5), 1):
        g = line(a, -1)
        p.curve(g, "c1" if i == 1 else "c1 dash", f"AD{i}", a - 9, min(9.6, a - 0.6))
        p.guide(meet(g, f, 0, 8.9), f"P{i}", f"Y{i}")
    p.vline(9, "gr", "Capacity")
    return p


def keynes():
    p = Panel("Keynesian", "Price level", "Real GDP")
    f = lambda x: 2 + 1.1 * max(0, x - 3.5) ** 2 / (9 - x) if x < 8.99 else 99
    p.curve(f, "c2", "LRAS", 0.4, 8.9)
    for i, a in enumerate((4.5, 6.5), 1):
        p.curve(line(a, -1), "c1", f"AD{i}", 0.3, a - 0.3)
        p.guide(meet(line(a, -1), f, 0, 8.9), "", f"Y{i}")
    for i, a in enumerate((12, 15), 3):
        p.curve(line(a, -1), "c1 dash", f"AD{i}", a - 9, 9.6)
        p.guide(meet(line(a, -1), f, 0, 8.9), f"P{i}", "")
    return p


def classical():
    p = Panel("Classical", "Price level", "Real GDP")
    p.vline(6, "c2", "LRAS")
    for i, a in enumerate((9, 13), 1):
        p.curve(line(a, -1), "c1" if i == 1 else "c1 dash", f"AD{i}", max(0.6, a - 9.5), min(9.6, a - 0.6))
        p.guide((6, a - 6), f"P{i}", "Yf" if i == 1 else "")
    return p


def phillips():
    p = Panel("", "Inflation rate", "Unemployment rate")
    for i, k in enumerate((14, 30), 1):
        f = lambda u, k=k: k / u - 0.8
        p.curve(f, "c1" if i == 1 else "c1 dash", f"SRPC{i}", k / 11, 9.6)
    for u, k, n, m in ((5.5, 14, "A", "π1"), (2.6, 14, "B", "π2"), (4.2, 30, "C", "π3")):
        p.guide((u, k / u - 0.8), m, None)
        p.seg((u, 0), (u, k / u - 0.8), "gr dash"); p.label((u, k / u - 0.8), n, "lbl bd", "start", 5, -5)
    p.arrow((4.6, 2.9), (6.2, 4.9))
    return p


def ppf(kind):
    p = Panel("", "Capital goods", "Consumer goods")
    arc = lambda r: (lambda x: max(0, r * r - x * x) ** 0.5)
    pt = lambda r, x: (x, (r * r - x * x) ** 0.5)
    p.curve(arc(7), "c1", "PPF1", 0, 6.99, at="start" if False else "end")
    if kind in ("move", "shift"):
        p.curve(arc(9.4), "c1 dash", "PPF2", 0, 9.39)
    if kind == "move":
        for x, n in ((5.6, "A"), (3.0, "B")):
            p.guide(pt(7, x), "", ""); p.label(pt(7, x), n, "lbl bd", "start", 5, -6)
        p.arrow((5.5, 4.7), (3.6, 6.3))
    if kind == "shift":
        p.arrow((4.4, 5.9), (5.8, 7.0))
    if kind == "inside":
        for q, n in ((pt(7, 4.2), "A: efficient"), ((2.8, 3.0), "B: under-used")):
            p.guide(q, None, None); p.label(q, n, "lbl bd", "start", 7, -2)
        p.arrow((3.1, 3.4), (3.9, 5.0))
    return p


# ---- supply and demand ----

def base(y="Price", x="Quantity", title=""):
    return Panel(title, y, x)


def demand_revenue():
    p, f = base(), line(9, -0.7)
    p.curve(f, "c1", "D", 0.5, 9.5)
    q1, q2 = (9 - 6) / 0.7, (9 - 4.6) / 0.7
    p.area([(0, 4.6), (q1, 4.6), (q1, 6), (0, 6)], "f2", "Revenue lost")
    p.area([(q1, 0), (q2, 0), (q2, 4.6), (q1, 4.6)], "f3", "Gained")
    p.guide((q1, 6), "P1", "Q1"); p.guide((q2, 4.6), "P2", "Q2")
    return p


def sd_shift(d=(D,), s=(S,), y="Price", x="Quantity", pts=None, ylab="P", xlab="Q"):
    p = base(y, x)
    for i, f in enumerate(d):
        x0, x1 = _span(f)
        p.curve(f, "c1" if not i else "c1 dash", f"D{i + 1}" if len(d) > 1 else "D", x0, x1)
    for i, f in enumerate(s):
        x0, x1 = _span(f)
        p.curve(f, "c3" if not i else "c3 dash", f"S{i + 1}" if len(s) > 1 else "S", x0, x1)
    for i, (df, sf) in enumerate(pts, 1):
        p.guide(meet(d[df], s[sf], 0, 10), f"{ylab}{i}", f"{xlab}{i}")
    return p


def _span(f):
    """The part of a straight line that stays on the chart."""
    xs = [x / 20 for x in range(8, 195) if 0.5 <= f(x / 20) <= 9.6]
    return xs[0], xs[-1]


def water():
    p, f = base("Price of water", "Quantity of water"), line(11, -1.3)
    p.curve(f, "c1", "D", *_span(f))
    p.vline(6, "c3", "S1"); p.vline(3.8, "c3 dash", "S2")
    p.guide((6, f(6)), "P1", "Q1"); p.guide((3.8, f(3.8)), "P2", "Q2")
    p.guide((meet(f, lambda x: f(6))[0], f(6)), None, None, False)
    p.label((4.9, f(6)), "shortage at P1", "sm", "middle", 0, 14)
    return p


def surplus():
    s2 = line(-3, 1)
    p = sd_shift(s=(S, s2), pts=[(0, 0), (0, 1)])
    p.area([(0, 5), (5, 5), (0, 10)], "f1", "Old surplus", (1.6, 6.3))
    p.area([(0, 3.5), (6.5, 3.5), (5, 5), (0, 5)], "f3", "Extra surplus", (2.4, 4.25))
    return p


def tax(revenue=False, welfare=False):
    d, s1 = line(14, -2), line(0, 1)
    d = line(13, -1.8)
    s2 = line(4.2, 1)
    p = sd_shift((d,), (s1, s2), pts=[(0, 0), (0, 1)])
    q1, p1 = meet(d, s1); q2, p2 = meet(d, s2); p3 = s1(q2)
    p.area([(0, p1), (q2, p1), (q2, p2), (0, p2)], "f4", "Consumers pay", (q2 / 2, (p1 + p2) / 2))
    p.area([(0, p3), (q2, p3), (q2, p1), (0, p1)], "f2", "Producers pay", (q2 / 2, (p1 + p3) / 2))
    p.guide((q2, p3), "P3", None, False)
    if revenue: p.label((q2 / 2, p3), "Tax revenue = both areas", "sm", "middle", 0, 14)
    return p


def subsidy():
    s1, s2 = line(3.6, 1), line(-0.8, 1)
    p = sd_shift(s=(s1, s2), pts=[(0, 0), (0, 1)])
    q1, p1 = meet(D, s1); q2, p2 = meet(D, s2); p3 = s1(q2)
    p.area([(0, p2), (q2, p2), (q2, p1), (0, p1)], "f1", "Consumer gain", (q2 / 2, (p1 + p2) / 2))
    p.area([(0, p1), (q2, p1), (q2, p3), (0, p3)], "f3", "Producer gain", (q2 / 2, (p1 + p3) / 2))
    p.guide((q2, p3), "P3", None)
    return p


def external_cost(tax_on=False):
    msb, mpc, msc = D, line(0, 1), line(3, 1)
    p = base("Costs and benefits", "Output")
    p.curve(msb, "c1", "MPB = MSB", 0.8, 9.4)
    p.curve(mpc, "c3", "MPC", 0.5, 8.8)
    p.curve(msc, "c2", "MSC = MPC + tax" if tax_on else "MSC", 0.5, 6.6)
    q1, p1 = meet(msb, mpc); q2, p2 = meet(msb, msc)
    if tax_on:
        p.guide((q1, p1), "P1", "Q1"); p.guide((q2, p2), "P2", "Q2")
        p.arrow((7.2, 7.4), (7.2, 9.4)); p.label((7.2, 8.4), "tax", "sm", "start", 6, 0)
    else:
        p.area([(q2, p2), (q1, msc(q1)), (q1, p1)], "f2", "Welfare loss", (7.6, 5.4))
        p.guide((q1, p1), "P1", "Q1"); p.guide((q2, p2), "P2", "Q2")
        p.seg((q1, p1), (q1, msc(q1)), "gr dash")
    return p


def external_benefit():
    mpb, msb, msc = D, line(13, -1), line(1, 1)
    p = base("Costs and benefits", "Quantity")
    p.curve(msc, "c3", "MSC = MPC", 0.5, 8.6)
    p.curve(mpb, "c1", "MPB", 0.8, 9.4)
    p.curve(msb, "c2", "MSB", 3.2, 9.6)
    q1, p1 = meet(mpb, msc); q2, p2 = meet(msb, msc)
    p.area([(q1, p1), (q1, msb(q1)), (q2, p2)], "f2", "Welfare loss", (8, 7))
    p.guide((q1, p1), "P1", "Q1"); p.guide((q2, p2), "P2", "Q2")
    p.seg((q1, p1), (q1, msb(q1)), "gr dash")
    return p


def control(price, name, short):
    p = sd_shift(pts=[])
    p.guide((5, 5), "Pe", "Qe")
    q1, q2 = sorted((10 - price, price))
    p.seg((0, price), (9.6, price), "c2 dash"); p.label((9.6, price), name, "lbl bd", "start", 3, 4)
    for q in (q1, q2): p.guide((q, price), None, "Q1" if q == q1 else "Q2")
    p.label((5, price), short, "sm", "middle", 0, -7 if price > 5 else 15)
    return p


# ---- labour ----

def labour_min(title="", wage="Wmin"):
    p = base("Wage rate", "Quantity of labour", title)
    p.curve(D, "c1", "D", 0.6, 9.4); p.curve(S, "c3", "S", 0.6, 9.4)
    p.guide((5, 5), "We", "Qe")
    p.seg((0, 7), (9.4, 7), "c2 dash"); p.label((9.4, 7), wage, "lbl bd", "start", 3, 4)
    p.guide((3, 7), None, "Qd"); p.guide((7, 7), None, "Qs")
    p.label((5, 7), "excess supply", "sm", "middle", 0, -7)
    return p


def monopsony():
    p = base("Wage rate", "Quantity of labour")
    acl, mcl, mrp = line(2, 0.6), line(2, 1.2), line(9, -0.6)
    p.curve(acl, "c3", "S = ACL", 0.3, 8.8); p.curve(mcl, "c2", "MCL", 0.3, 6.6); p.curve(mrp, "c1", "D = MRP", 0.3, 9)
    lm = meet(mrp, mcl)[0]
    p.guide((lm, mrp(lm)), "", None); p.seg((lm, acl(lm)), (lm, mrp(lm)), "gr dash"); p.guide((lm, acl(lm)), "Wm", "Lm")
    p.guide(meet(mrp, acl), "Wc", "Lc")
    return p


def wage_market(title, d, s):
    p = base("Wage", "Workers", title)
    p.curve(d, "c1", "D = MRP", *_span(d)); p.curve(s, "c3", "S", *_span(s))
    p.guide(meet(d, s), "W", "Q")
    return p


# ---- costs and revenues ----

def lrac(diseconomies=True, mes=False):
    p = Panel("", "Average cost", "Output")
    if diseconomies:
        f = lambda q: 2.5 + 0.34 * max(0, 4.5 - q) ** 2 + 0.3 * max(0, q - 6) ** 2
    else:
        f = lambda q: 2.3 + 9 / (q + 0.6)
    p.curve(f, "c1", "LRAC", 0.8, 9.6)
    if diseconomies:
        if mes: p.guide((4.5, 2.5), "", "MES")
        p.label((2.6, 1.2), "Economies of scale", "sm", "middle")
        p.label((8.4, 1.2), "Diseconomies", "sm", "middle")
    else:
        p.guide((2.5, f(2.5)), "C1", "Q1"); p.guide((7, f(7)), "C2", "Q2")
        p.arrow((3.4, f(2.5)), (6.2, f(7) + 0.8))
    return p


def firm(title="", ar=line(10, -0.6), mr=line(10, -1.2), mc=MC, ac=AC, names=("AR", "MR", "MC", "AC")):
    p = Panel(title, "Price / cost", "Output")
    if ar: p.curve(ar, "c1", names[0], 0.3, 9.9)
    if mr:
        end = min(9.6, max(x / 20 for x in range(8, 200) if mr(x / 20) >= 0.7))
        p.curve(mr, "c1 dash", names[1], 0.3, end)
    if mc: p.curve(mc, "c2", names[2], 1, 9.9)
    if ac: p.curve(ac, "c3", names[3], 1.4, 9.9)
    return p


def profit_diagram(title="", shade="Supernormal profit", **kw):
    ar, mr = kw.get("ar", line(10, -0.6)), kw.get("mr", line(10, -1.2))
    p = firm(title, **kw)
    q = meet(mr, MC, 3, 10)[0]
    if shade:
        p.area([(0, AC(q)), (q, AC(q)), (q, ar(q)), (0, ar(q))], "f3", shade, (q * 0.3, (AC(q) + ar(q)) / 2))
        p.guide((q, AC(q)), "C1", None, False)
    p.guide((q, ar(q)), "P1", "Q1"); p.guide((q, MC(q)), None, None)
    return p


def objectives(other):
    """other: 'sales' (AC = AR), 'revenue' (MR = 0)."""
    ar, mr = line(10, -0.6), line(10, -1.2)
    p = firm()
    q1 = meet(mr, MC, 3, 10)[0]
    q2 = 10 / 1.2 if other == "revenue" else meet(ar, AC, 8, 10.4)[0]
    p.guide((q1, ar(q1)), "P1", "Q1"); p.guide((q1, MC(q1)), None, None)
    p.guide((q2, ar(q2)), "P2", "Q2")
    if other == "revenue": p.label((q2, 0), "MR = 0", "sm", "middle", 0, 27)
    return p


def shutdown():
    p = firm(ar=None, mr=None)
    p.curve(AVC, "c4", "AVC", 1, 9.9)
    price, q = 1.3, meet(lambda x: 1.3, MC, 3, 9)[0]
    p.seg((0, price), (9.6, price), "c1"); p.label((9.6, price), "P = AR = MR", "sm", "end", 0, 15)
    p.area([(0, price), (q, price), (q, AC(q)), (0, AC(q))], "f2", "Loss", (q * 0.4, (price + AC(q)) / 2))
    p.guide((q, price), "P1", "Q1"); p.guide((q, AC(q)), "C1", None)
    return p


def cost_rise():
    ar, mr = line(10, -0.6), line(10, -1.2)
    mc2, ac2 = lambda q: MC(q) + 2.2, lambda q: AC(q) + 2.2
    p = firm(names=("AR", "MR", "MC1", "AC1"))
    p.curve(mc2, "c2 dash", "MC2", 1, 9.4); p.curve(ac2, "c3 dash", "AC2", 1.8, 9.9)
    for i, f in enumerate((MC, mc2), 1):
        q = meet(mr, f, 3, 10)[0]
        p.guide((q, ar(q)), f"P{i}", f"Q{i}")
    return p


def tangency():
    return profit_diagram("Long run", "", ar=line(7.05, -0.58), mr=line(7.05, -1.16))


def pc_market():
    p = sd_shift(s=(line(1, 1), line(3.53 - 6.47, 1)), pts=[(0, 0), (0, 1)])
    p.title = "Market"
    return p


def pc_firm(title="Firm", both=True):
    p = firm(title, ar=None, mr=None)
    low = min(AC(x / 100) for x in range(500, 900))
    prices = (5.5, low) if both else (low,)
    for i, price in enumerate(prices, 1):
        p.seg((0, price), (9.6, price), "c1" if i == 1 else "c1 dash")
        p.label((0.5, price), f"AR{i} = MR{i}" if both else "AR = MR", "sm", "start", 0, -5)
        q = meet(lambda x: price, MC, 4, 10)[0]
        p.guide((q, price), f"P{i}" if both else "P", f"q{i}" if both else "q")
    return p


def cheaper_monopoly(title, c1, c2):
    ar, mr = line(10, -0.8), line(10, -1.6)
    p = Panel(title, "Price / cost", "Output")
    p.curve(ar, "c1", "AR", 0.3, 9.9); p.curve(mr, "c1 dash", "MR", 0.3, 6.1)
    p.seg((0, c1), (9.4, c1), "c2"); p.label((9.4, c1), "MC1", "lbl bd", "start", 3, 4)
    p.seg((0, c2), (9.4, c2), "c3"); p.label((9.4, c2), "MC2", "lbl bd", "start", 3, 4)
    qc, qm = (10 - c1) / 0.8, (10 - c2) / 1.6
    p.guide((qc, c1), "Pc", "Qc"); p.guide((qm, ar(qm)), "Pm", "Qm"); p.guide((qm, c2), None, None)
    return p


def deadweight(title="Same costs"):
    ar, mr = line(10, -0.8), line(10, -1.6)
    p = Panel(title, "Price / cost", "Output")
    p.curve(ar, "c1", "AR", 0.3, 9.9); p.curve(mr, "c1 dash", "MR", 0.3, 6.1)
    p.seg((0, 4), (9.4, 4), "c2"); p.label((9.4, 4), "MC = AC", "sm", "end", 0, 15)
    qm, qc = 6 / 1.6, 6 / 0.8
    p.area([(0, 4), (qm, 4), (qm, ar(qm)), (0, ar(qm))], "f3", "Profit")
    p.area([(qm, ar(qm)), (qc, 4), (qm, 4)], "f2", "DWL", (4.8, 5))
    p.guide((qm, ar(qm)), "Pm", "Qm"); p.guide((qc, 4), "Pc", "Qc")
    return p


def market_price(title, ar, mr, mc):
    p = Panel(title, "Price / cost", "Quantity")
    p.curve(ar, "c1", "AR", *_span(ar)); p.curve(mr, "c1 dash", "MR", *_span(mr))
    p.seg((0, mc), (9.6, mc), "c2"); p.label((9.6, mc), "MC", "lbl bd", "start", 3, 4)
    q = meet(mr, lambda x: mc, 0, 10)[0]
    p.guide((q, ar(q)), "P", "Q"); p.guide((q, mc), None, None)
    return p


def kinked():
    p = Panel("", "Price / cost", "Quantity")
    p.curve(line(7.5, -0.3), "c1", "", 0.3, 5); p.curve(line(12, -1.2), "c1", "AR", 5, 9.3)
    p.curve(line(7.5, -0.6), "c1 dash", "", 0.3, 5); p.curve(line(12, -2.4), "c1 dash", "MR", 5, 5)
    p.seg((5, 4.5), (5, 0.4), "gr"); p.seg((5, 0.4), (4.99, 0.4), "c1 dash"); p.label((5, 1), "MR gap", "sm", "start", 5, 0)
    for f, n in ((line(1.2, 0.2), "MC1"), (line(2.6, 0.25), "MC2")):
        p.curve(f, "c2" if n == "MC1" else "c2 dash", n, 1.5, 8)
    p.guide((5, 6), "P", "Q")
    return p


def payoff():
    p = Panel(axes=False)
    def text(x, y, t, cls="lbl", anchor="middle"):
        p.marks.append(f'<text class="{cls}" x="{x}" y="{y}" text-anchor="{anchor}">{t}</text>')
    text(214, 18, "Firm B", "lbl bd"); text(152, 40, "High price"); text(276, 40, "Cut price")
    text(14, 150, "Firm A", "lbl bd", "start"); text(84, 108, "High price", "lbl", "end"); text(84, 198, "Cut price", "lbl", "end")
    for i, (x, y, a, b, cls) in enumerate(((90, 60, 10, 10, "f3"), (214, 60, 6 - 6 + 4, 14, "f1"), (90, 150, 14, 4, "f1"), (214, 150, 6, 6, "f2"))):
        p.marks.append(f'<rect class="{cls}" x="{x}" y="{y}" width="124" height="90"/><rect x="{x}" y="{y}" width="124" height="90" fill="none" class="ax"/>')
        text(x + 62, y + 40, f"A: £{a}m"); text(x + 62, y + 62, f"B: £{b}m")
    return p


def limit_price():
    ar, mr = line(10, -0.6), line(10, -1.2)
    p = firm()
    q1, q2 = meet(mr, MC, 3, 10)[0], meet(ar, AC, 8, 10.4)[0]
    p.guide((q1, ar(q1)), "P1", "Q1"); p.guide((q1, MC(q1)), None, None)
    p.guide((q2, ar(q2)), "PL", "QL")
    return p


def natural():
    ar, mr, ac = line(9, -0.7), line(9, -1.4), lambda q: 2 + 14 / q
    p = Panel("", "Price / cost", "Output")
    p.curve(ar, "c1", "AR", 0.3, 9.8); p.curve(mr, "c1 dash", "MR", 0.3, 6.3)
    p.curve(ac, "c3", "AC", 1.75, 9.8); p.seg((0, 2), (9.6, 2), "c2"); p.label((9.6, 2), "MC", "lbl bd", "start", 3, 4)
    p.guide((5, ar(5)), "P1", "Q1"); p.guide((5, 2), None, None)
    p.guide(meet(ar, ac, 6, 9), "P2", "Q2")
    return p


DIAGRAMS = {
    ("t11", 4): lambda: [ppf("move")],
    ("t11", 6): lambda: [ppf("shift")],
    ("t11", 7): lambda: [ppf("inside")],
    ("t12a", 5): lambda: [demand_revenue()],
    ("t12b", 4): lambda: [sd_shift((line(14, -2),), (line(-1, 1), line(2, 1)), pts=[(0, 0), (0, 1)])],
    ("t12b", 5): lambda: [water()],
    ("t12b", 6): lambda: [sd_shift((line(9, -1), line(11, -1)), (line(1, 1), line(-2, 1)), pts=[(0, 0), (1, 1)])],
    ("t12c", 2): lambda: [surplus()],
    ("t12c", 3): lambda: [tax()],
    ("t12c", 4): lambda: [subsidy()],
    ("t12c", 6): lambda: [tax(revenue=True)],
    ("t13", 4): lambda: [external_cost()],
    ("t13", 5): lambda: [external_benefit()],
    ("t13", 6): lambda: [external_cost()],
    ("t14", 3): lambda: [control(7, "Min price", "excess supply")],
    ("t14", 5): lambda: [control(3, "Max price", "excess demand")],
    ("t14", 6): lambda: [external_cost(tax_on=True)],
    ("t21b", 4): lambda: [adas("sras", sras=(0, 2.5))],
    ("t21b", 6): lambda: [adas("ad", ad=(9, 12), title="Demand-pull"), adas("sras", sras=(0, 2.5), title="Cost-push")],
    ("t21c", 7): lambda: [adas("ad", ad=(11, 8), title="Fall in aggregate demand"), labour_min("Wage above equilibrium", "W1")],
    ("t21d", 5): lambda: [adas("ad", ad=(11, 8))],
    ("t21d", 7): lambda: [adas("ad", ad=(9, 12))],
    ("t22", 4): lambda: [adas("ad", ad=(11, 8))],
    ("t22", 6): lambda: [adas("lras", lras=(4.5, 6.5), ad=(9.5, 12.5), sras=())],
    ("t23", 4): lambda: [adas("sras", sras=(0, 2.5))],
    ("t23", 6): lambda: [keynes(), classical()],
    ("t24", 3): lambda: [near_capacity()],
    ("t24", 4): lambda: [adas("ad", ad=(6, 9), sras=(1,))],
    ("t24", 5): lambda: [adas("ad", ad=(11, 8))],
    ("t24", 6): lambda: [adas("ad", ad=(8, 10, 12))],
    ("t25", 3): lambda: [adas("lras", lras=(4.5, 6.5), ad=(9.5, 12), sras=())],
    ("t25", 6): lambda: [ppf("shift")],
    ("t26", 4): lambda: [adas("lras", lras=(4.5, 6.5), sras=())],
    ("t26", 5): lambda: [near_capacity()],
    ("t26", 6): lambda: [phillips()],
    ("t26", 7): lambda: [adas("lras", lras=(4.5, 6.5), sras=())],
    ("t31", 4): lambda: [lrac(diseconomies=False)],
    ("t31", 6): lambda: [lrac()],
    ("t32", 3): lambda: [objectives("sales")],
    ("t32", 5): lambda: [objectives("sales")],
    ("t32", 6): lambda: [objectives("revenue")],
    ("t33", 3): lambda: [lrac(diseconomies=False)],
    ("t33", 4): lambda: [shutdown()],
    ("t33", 5): lambda: [cost_rise()],
    ("t33", 6): lambda: [lrac(mes=True)],
    ("t34a", 3): lambda: [pc_market(), pc_firm()],
    ("t34a", 4): lambda: [tangency()],
    ("t34a", 5): lambda: [profit_diagram("Short run", ar=line(9, -0.6), mr=line(9, -1.2)), tangency()],
    ("t34a", 6): lambda: [pc_firm("Perfect competition: long run", both=False), cheaper_monopoly("Monopoly with lower costs", 7, 2)],
    ("t34b", 3): lambda: [payoff()],
    ("t34b", 6): lambda: [kinked()],
    ("t34c", 3): lambda: [market_price("Adults: inelastic", line(11, -1.6), line(11, -3.2), 3), market_price("Students: elastic", line(6, -0.5), line(6, -1), 3)],
    ("t34c", 4): lambda: [profit_diagram()],
    ("t34c", 5): lambda: [market_price("Peak", line(11, -1.2), line(11, -2.4), 2), market_price("Off-peak", line(6, -0.45), line(6, -0.9), 2)],
    ("t34c", 6): lambda: [deadweight(), cheaper_monopoly("Economies of scale", 7, 1)],
    ("t34d", 3): lambda: [monopsony()],
    ("t34d", 6): lambda: [limit_price()],
    ("t35", 5): lambda: [labour_min()],
    ("t35", 6): lambda: [wage_market("Software engineers", line(12, -1), line(0, 1.6)), wage_market("Care workers", line(6.5, -0.7), line(2, 0.15))],
    ("t36", 6): lambda: [natural()],
}


def figure(page, n, caption):
    panels = DIAGRAMS[page, n]()
    return (f'<figure class="xd">{"".join(p.svg(caption) for p in panels)}'
            f'<figcaption>{caption[0].upper() + caption[1:]}</figcaption></figure>')


def apply():
    """Puts figures in place of "Diagram to include" boxes, or redraws existing ones."""
    kit = pathlib.Path(__file__).parent / "artifact-kit"
    old = re.compile(r'<div class="tip"><b class="h">Diagram to include</b>(.*?)</div>|<figure class="xd">.*?<figcaption>(.*?)</figcaption></figure>', re.S)
    done = set()
    for path in sorted(kit.glob("t*.body.html")):
        page, n = path.name.split(".")[0], 0
        def block(m):
            nonlocal n
            n += 1
            def swap(d):
                done.add((page, n))
                return figure(page, n, d[1] or d[2])
            return old.sub(swap, m[0])
        path.write_text(re.sub(r'<details class="eq[^"]*">.*?</details>', block, path.read_text(), flags=re.S))
    print(len(done), "diagrams; unused:", set(DIAGRAMS) - done)


if __name__ == "__main__":
    apply()
