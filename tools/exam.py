"""Rewrites the Exam questions in kit pages from a plain-text source: python3 tools/exam.py <file.txt> ...

@t22                         page (tools/artifact-kit/t22.body.html)
#Assess|10|Question text     one question, in order
= 3                          keep the page's existing question 3 unchanged (e.g. a calculation)
> Extract: ...               short context printed with the question
D: ...                       caption of the diagram, which is drawn by examdiagrams.py
{K}text {A}text {N}text      one answer paragraph per line, coloured by assessment objective
! ...                        common mistake
"""
import re, sys, pathlib
from examdiagrams import figure

KIT = pathlib.Path(__file__).parent / "artifact-kit"
SPLIT = {8: "KAA 6 + evaluation 2", 10: "KAA 6 + evaluation 4", 12: "KAA 8 + evaluation 4", 15: "KAA 9 + evaluation 6", 25: "KAA 16 + evaluation 9"}
MINUTES = {4: 5, 5: 6, 8: 10, 9: 11, 10: 12, 12: 15, 15: 18, 25: 30}
INTRO = ("Written in the style of Edexcel {paper}. Each answer is a full-mark example of what can be written in the time shown "
         "(about 1.2 minutes a mark). Colours show where marks are earned; an examiner awards levels, not one mark per sentence. "
         "These are practice questions, not past-paper wording.")
BLOCK = re.compile(r'[ \t]*<details class="eq[^"]*">.*?</details>\n?', re.S)

def para(line):
    bits = re.split(r"\{([KANE])\}", line)
    assert not bits[0].strip(), "untagged text: " + line[:60]
    return "<p>" + " ".join(f'<span class="mk {c.lower()}" data-t="{c}">{t.strip()}</span>' for c, t in zip(bits[1::2], bits[2::2])) + "</p>"

def render(page, n, cmd, marks, question, lines):
    ctx = "".join(f'<div class="tip"><b class="h">Extract</b>{l[1:].strip()}</div>' for l in lines if l.startswith(">"))
    dia = "".join(figure(page, n, l[2:].strip()) for l in lines if l.startswith("D:"))
    ans = "".join(para(l) for l in lines if l.startswith("{"))
    warn = "".join(f'<div class="warn"><b class="h">Common mistake</b>{l[1:].strip()}</div>' for l in lines if l.startswith("!"))
    assert ans, question
    split = f" <small>({SPLIT[marks]})</small>" if marks in SPLIT else ""
    words = len(re.sub(r"<[^>]+>", " ", ans).split())
    print(f"  Q{n} {marks}m {words}w")
    return (f'  <details class="eq"><summary>Q{n} <span class="cmd">{cmd}</span> <span class="mark">{marks} marks</span> {question}{split}</summary>'
            f'<div class="body">{ctx}<p class="note">Time: about {MINUTES[marks]} minutes.</p>{dia}<div class="ans">{ans}</div>{warn}</div></details>\n')

def apply(name, qs):
    path = KIT / f"{name}.body.html"
    s = path.read_text()
    old = BLOCK.findall(s)
    assert old, name
    print(name)
    new = []
    for i, q in enumerate(qs, 1):
        if q[0] == "=":
            new.append(re.sub(r"<summary>Q\d+ ", f"<summary>Q{i} ", old[int(q[1]) - 1]))
        else:
            new.append(render(name, i, q[0], int(q[1]), q[2], q[3]))
    first, last = s.index(old[0]), s.index(old[-1]) + len(old[-1])
    s = s[:first] + "".join(new) + s[last:]
    s = re.sub(r"<p>Written in the style of Edexcel (Paper \d)\..*?</p>", lambda m: "<p>" + INTRO.format(paper=m[1]) + "</p>", s)
    path.write_text(s)

def parse(text):
    pages, qs = {}, None
    for line in text.splitlines():
        line = line.strip()
        if not line: continue
        if line.startswith("@"): qs = pages[line[1:]] = []
        elif line.startswith("#"): qs.append(line[1:].split("|", 2) + [[]])
        elif line.startswith("= "): qs.append(("=", line[2:]))
        else: qs[-1][3].append(line)
    return pages

for f in sys.argv[1:]:
    for name, qs in parse(pathlib.Path(f).read_text()).items():
        apply(name, qs)
