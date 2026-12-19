# Artifact kit

Shared components for the chapter reviews (stepper animations, sliders, drag-and-drop classify and match, ordering, calculations, quizzes, flashcards, tabs, colour-coded model answers, light/dark theme).

- `lib.css`, `lib.js`: the components. `econ.js`: `Plot()` helper for axes-and-curves diagrams; `assemble.py` appends it to `lib.js`.
- `<name>.body.html` and `<name>.js`: the content of each review. Current ones: `t11` nature of economics, `t12a` demand and elasticities, `t12b` supply and price determination, `t12c` surplus, taxes and behaviour, `t13` market failure, `t14` government intervention, `t21a` measuring economic growth, `t21b` inflation, `t21c` employment and unemployment, `t21d` balance of payments, `t22` aggregate demand, `t23` aggregate supply, `t24` national income, `t25` economic growth, `t26` macroeconomic objectives and policy, `t31` business growth, `t34a` perfect and monopolistic competition, `t34b` oligopoly, `t34c` monopoly and price discrimination, `t34d` monopsony and contestability, `t35` labour market, `t36` government intervention, `wca` writing clear answers, `qs` quantitative skills, `xpg` how the exam papers work (exam preparation).
- `assemble.py <name> "<title>" <slug>` writes `artifacts_src/<slug>/index.html`. Then run `python3 build.py` from the repo root.
- `../mkassess.py` writes `assessments/<slug>.json` from a compact list of MCQ and numeric questions. `build.py` turns them into `supabase/assessments_seed.sql`.
- `../port_old.py` was a one-off that ported pages from the old eunice-economics site (exam technique pages, 3.2 and 3.3 notes) into standalone artifacts.
- `node tools/artifact-kit/chkall.mjs [slug ...]` scans diagrams for crossed, overlapping or cut-off labels (run it after changing any diagram). `../declutter.js` is added to every SVG page at build time to tidy labels.
