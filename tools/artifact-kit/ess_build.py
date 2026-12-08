"""Writes ess.body.html and ess.js from ess_data.py. Then: python3 assemble.py ess "Marked Essays and Improvements" marked-essays"""
import re, html, pathlib
from ess_data import ESSAYS
d = pathlib.Path(__file__).parent
TAGS = {"k": "K", "a": "A", "n": "N", "e": "E"}

DGCAP = {"herLabour": "Her first diagram, redrawn with her labels: steep supply curves SL1 and SL2, with MRP1 shifting to MRP2.",
         "herBackward": "Her second diagram, redrawn with her labels: backward-bending supply curves SL1 and SL2.",
         "labInelastic": "Wage inelastic supply: a rise in MRP raises the wage sharply (W₁ to W₂) but employment only a little (Q₁ to Q₂). At W₁ firms now want Qd engineers, so the shortage is Q₁ to Qd.",
         "labShift": "Migration or training shifts supply from S₁ to S₂: the wage falls from W₁ to W₂ and employment rises from Q₁ to Q₂.",
         "mono1": "Monopsony: the supermarket buys where MCI = MRP (Q₁) and pays P₁ from the supply curve, below the competitive price Pc. The red triangle is the deadweight loss.",
         "mono2": "Monopsony in the book market: Amazon buys Q₁ where MCI = MRP and pays P₁ from the supply curve. P₁ is below the publisher's average cost (dashed line), so the publisher earns less than normal profit.",
         "nat": "Natural monopoly: market demand cuts LRAC while LRAC is still falling. One firm producing 194 has a lower average cost than two firms producing 97 each, so duplicating the network raises cost.",
         "pd": "Third-degree price discrimination: MC = MR in each sub-market gives price G for inelastic adults (A), price H for elastic young people (B), and a single price E if the markets are combined (C). Green rectangles show profit.",
         "lrac": "Economies of scale: higher output moves the firm down its LRAC, from C₁ to C₂, because bulk buying and spreading of fixed costs lower the cost per unit.",
         "monopoly": "A firm with market power: output Q where MC = MR, price P read off the AR curve, supernormal profit shaded, and P above MC, which is allocatively inefficient.",
         "contestF": "Contestable market: a fragrance brand could earn supernormal profit at P₁, but the threat of entry from firms like Bytedance pushes price towards P₂ = AC, where only normal profit is earned.",
         "lracF": "Economies of scale: a large group such as Estée Lauder produces at Q₂ with a lower cost per bottle (C₂) than a small niche brand at Q₁ (C₁), giving it a cost advantage over entrants.",
         "herMonopsony": "Her monopsony diagram, redrawn with her labels.",
         "herMonopsony2": "Her monopsony diagram, redrawn with her labels.",
         "herCostfall": "Her second diagram, redrawn: a fall from MC₁ = AC₁ to MC₂ = AC₂, with price falling from P₁ to P₂.",
         "herMonopolyApple": "Her monopoly diagram, redrawn larger: MC, LRAC, AR and MR, with the supernormal profit area.",
         "herCoffee": "Her diagram, redrawn: supernormal profit at P₁ and Q₁, then P₂ and Q₂ where AR = AC.",
         "herFrag": "Her diagram, redrawn as she drew it: AR, MR and MC = AC, P₁ at A, MR = MC at B, then price lowered to P₂ = AC at Q₂. The profit area is not shaded, as on her page.",
         "kinked": "Kinked demand curve: rivals match a price cut but not a price rise, so demand is inelastic below P* and elastic above it. Price competition is likely to raise the value of sales very little.",
         "contest": "Contestable market: the incumbent could earn supernormal profit at P₁, but the threat of entry pushes price towards P₂ = AC, where it earns only normal profit."}

def conv(text):
    """Student text: only missed marks are highlighted."""
    t = html.escape(text.strip(), quote=False)
    t = re.sub(r"\{(k|a|n|e):(.*?)\}", lambda m: m[2], t, flags=re.S)
    t = re.sub(r"\{x(\d+):(.*?)\}", lambda m: f'<mark class="hl miss" data-n="{m[1]}">{m[2]}</mark>', t, flags=re.S)
    t = re.sub(r"\{del:(.*?)\}", lambda m: f"<del>{m[1]}</del>", t, flags=re.S)
    return "".join(f"<p>{p.strip()}</p>" for p in t.split("\n\n") if p.strip())

SENT = re.compile(r"(?<=[.!?])\s+(?=[A-Z£])")

def chain(text):
    """Improved text: each paragraph becomes a chain of one-sentence steps joined by arrows."""
    out = []
    for p in text.strip().split("\n\n"):
        p = p.strip()
        m = re.fullmatch(r"\[\[dg:(\w+)\]\]", p)
        if m:
            out.append(f'<figure class="dg"><div data-dg="{m[1]}"></div><figcaption>{html.escape(DGCAP[m[1]], quote=False)}</figcaption></figure>')
            continue
        steps = []
        for mm in re.finditer(r"\{(k|a|n|e):(.*?)\}", p, flags=re.S):
            for sent in SENT.split(mm[2].strip()):
                steps.append((mm[1], html.escape(sent.strip(), quote=False)))
        parts = []
        for n, (t, sent) in enumerate(steps, 1):
            if n > 1:
                parts.append('<div class="ar" aria-hidden="true">↓</div>')
            parts.append(f'<div class="st {t}"><span class="no">{n}</span><span class="tx">{sent}</span><span class="ty">{TAGS[t]}</span></div>')
        out.append('<div class="chain-p">' + "".join(parts) + "</div>")
    return "".join(out)

def plain(text):
    return conv(text)[3:-4]

e = html.escape
CSS = """<style>
.qbox{background:var(--surface);border:1px solid var(--line);border-left:4px solid var(--accent);border-radius:0 10px 10px 0;padding:12px 16px;margin:10px 0 16px}
.qbox .qt{font-weight:600;margin:4px 0}
.wrap{max-width:1320px}
.sbs{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:20px;align-items:start}
@media(max-width:900px){.sbs{grid-template-columns:1fr}}
.col h3{margin-top:4px}
.imp{border:1px solid var(--good);background:var(--surface);padding:12px 14px;border-radius:8px}
.imp b.h{display:block;font:700 .72rem var(--sans);letter-spacing:.06em;text-transform:uppercase;color:var(--good);margin-bottom:8px}
.chain-p{margin:0 0 18px}
.chain-p .st{display:flex;gap:8px;align-items:flex-start;border:1px solid var(--line);border-left-width:5px;border-radius:8px;padding:7px 10px;background:var(--bg);font-size:.95rem;line-height:1.5}
.chain-p .st.k{border-left-color:var(--k)} .chain-p .st.a{border-left-color:var(--a)} .chain-p .st.n{border-left-color:var(--n)} .chain-p .st.e{border-left-color:var(--e)}
.chain-p .no{flex:none;font:700 .72rem var(--sans);width:20px;height:20px;line-height:20px;text-align:center;border-radius:50%;background:var(--accent);color:var(--accent-ink);margin-top:2px}
.chain-p .tx{flex:1}
.chain-p .ty{flex:none;font:700 .62rem var(--sans);opacity:.7;margin-top:4px}
.chain-p .ar{text-align:center;color:var(--accent);font-weight:700;line-height:1.1;margin:1px 0}
.dgn{margin-top:14px;border-top:1px solid var(--line);padding-top:8px}
.dgn ul{list-style:none;padding-left:0}
.dgn li{padding-left:22px;position:relative}
.dgn li.ok::before{content:"✓";position:absolute;left:2px;color:var(--good);font-weight:700}
.dgn li.miss::before{content:"✗";position:absolute;left:2px;color:var(--bad);font-weight:700}
h4.hd{margin:14px 0 4px}
.mk3{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:18px}
@media(max-width:900px){.mk3{grid-template-columns:1fr}}
.stu{border:1px dashed var(--line);background:var(--surface);padding:12px 16px;border-radius:8px}
.stu b.h,.mkpanel b.h{display:block;font:700 .72rem var(--sans);letter-spacing:.1em;text-transform:uppercase;color:var(--muted);margin-bottom:6px}
.stu p{margin:0 0 .8em}
.mkpanel{background:var(--surface);border:1px solid var(--line);border-radius:10px;padding:12px 16px}
.mkpanel .score{font:700 1.6rem var(--serif);margin:0}
.mkpanel h4{margin:14px 0 4px;font-size:.95rem}
.mkpanel ul,.mkpanel ol{margin:0;padding-left:20px;font-size:.92rem}
.mkpanel li{margin-bottom:5px}
.mkpanel .tg{font:700 .7rem var(--sans);padding:1px 6px;border-radius:99px;color:#fff;margin-right:4px}
.tg.K{background:var(--k)} .tg.A{background:var(--a)} .tg.N{background:var(--n)} .tg.E{background:var(--e)}
mark.hl{padding:1px 3px;border-radius:3px;color:inherit;background:var(--bad-soft);border-bottom:2px solid var(--bad)}
mark.hl[data-n]::after{content:attr(data-n);font:700 .64rem var(--sans);vertical-align:super;margin-left:2px;color:var(--bad)}
.stu .mk{border-bottom-width:2px}
.stu del{opacity:.6}
.diagbox{border:1px dashed var(--accent);background:var(--accent-soft);padding:10px 14px;border-radius:8px;margin:10px 0;font-size:.95rem}
table.tb{border-collapse:collapse;margin:10px 0;font-size:.95rem;width:100%}
table.tb th,table.tb td{border:1px solid var(--line);padding:7px 11px;text-align:left;vertical-align:top}
table.tb th{background:var(--soft)}
.legend2{display:flex;gap:14px;flex-wrap:wrap;font-size:.85rem;margin:8px 0}
.legend2 i{display:inline-block;width:12px;height:12px;border-radius:3px;margin-right:5px;vertical-align:-1px}
.legend2 .miss i{background:var(--bad-soft);border-bottom:2px solid var(--bad)}
.ans p{margin:0 0 .8em}
.dg{margin:14px 0;padding:10px;background:var(--surface);border:1px solid var(--line);border-radius:10px}
.dg svg{display:block;width:100%;height:auto}
.dg3{display:flex;flex-wrap:wrap;gap:8px}
.dg3 svg{flex:1 1 280px;min-width:0}
.dg figcaption{font-size:.88rem;color:var(--muted);margin-top:6px}
</style>"""

tabs = "\n".join(f'  <button role="tab" data-p="{x["id"]}">{e(x["tab"])}</button>' for x in ESSAYS)
secs = []
for x in ESSAYS:
    earned = "".join(f'<li><span class="tg {t}">{t}</span>{e(s)}</li>' for t, s in x["earned"])
    missed = "".join(f"<li>{e(s)}</li>" for s in x["missed"])
    omitted = "".join(f"<li>{e(s)}</li>" for s in x["omitted"])
    herfigs = "".join(f'<figure class="dg"><div data-dg="{d}"></div><figcaption>{html.escape(DGCAP[d], quote=False)}</figcaption></figure>' for d in x.get("her", []))
    if herfigs:
        herfigs = '<h4 class="hd">Her diagram' + ("s" if len(x["her"]) > 1 else "") + ', redrawn</h4>' + herfigs
    dgnotes = "".join(f'<li class="{k}">{e(t)}</li>' for k, t in x.get("dgnotes", []))
    rows = "".join(f"<tr><td>{plain(a)}</td><td>{plain(b)}</td></tr>" for a, b in x["changes"])
    secs.append(f"""
<section id="{x['id']}" role="tabpanel" hidden>
  <h2>{e(x['title'])}</h2>
  <div class="qbox"><span class="cmd">{e(x['cmd'])}</span> <span class="mark">{e(x['marks'])}</span><p class="qt">{e(x['q'])}</p><p class="note">{e(x['ctx'])}</p></div>

  <div class="sbs">
    <div class="col">
      <h3>Her answer</h3>
      <div class="stu"><b class="h">Student answer, typed as written</b>{conv(x['essay'])}</div>
      {herfigs}
    </div>
    <div class="col">
      <h3>An improved version</h3>
      <div class="diagbox"><b>What to draw and label.</b> {e(x['diagram'])}</div>
      <div class="imp"><b class="h">Each box is one step. The arrow means the next step is caused by it.</b>{chain(x['improved'])}</div>
      <p class="note">An answer like this is aiming at about {e(x['band'])}. Wording is hedged (could, may, likely) because the analysis is conditional.</p>
    </div>
  </div>

  <h3>Marking</h3>
  <div class="mkpanel">
    <p class="score">{e(x['score'])}</p>
    <p class="note">{e(x['split'])}</p>
    <div class="mk3">
      <div><h4>How the marks were earned</h4><ul>{earned}</ul></div>
      <div><h4>How marks were missed: in her answer (numbers match the highlights)</h4><ol>{missed}</ol></div>
      <div><h4>How marks were missed: not there at all</h4><ul>{omitted}</ul></div>
    </div>
    <div class="dgn"><h4>Her diagram</h4><ul>{dgnotes}</ul></div>
  </div>

  <h3>What changed, and why it earns more</h3>
  <table class="tb"><tr><th>What changed</th><th>Why it earns more marks</th></tr>{rows}</table>
</section>""")

body = f"""{CSS}
<div class="wrap">
<header class="top">
  <div class="eyebrow">Edexcel A-Level Economics A · 9EC0 · Exam preparation</div>
  <h1>Marked Essays and Improvements</h1>
  <p class="lead">Nine real answers, typed up as written. For each one: the question, her answer beside an improved version broken into its chain of steps, then the marking and an explanation of why each change earns more.</p>
  <div class="legend2"><span class="miss"><i></i>Mark missed in her answer (the number matches the marking below)</span></div>
  <div class="key"><span class="k"><i></i>Knowledge (K)</span><span class="a"><i></i>Application (A)</span><span class="n"><i></i>Analysis (N)</span><span class="e"><i></i>Evaluation (E)</span><span class="note">(step colours in the improved versions)</span></div>
  <p class="note">Marks are estimates against the Edexcel level descriptors (knowledge, application and analysis, then evaluation) and are not official. The wording of the questions is paraphrased where a longer extract was used.</p>
</header>

<nav class="tablist" role="tablist" aria-label="Essays">
{tabs}
</nav>
{''.join(secs)}
</div>
"""
(d / "ess.body.html").write_text(body, encoding="utf-8")
(d / "ess.js").write_text((d / "ess_diagrams.js").read_text(), encoding="utf-8")
print(len(body) // 1024, "KB")
