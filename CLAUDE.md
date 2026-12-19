# Edexcel A-Level Economics site

Static GitHub Pages site for Pearson Edexcel Economics A (9EC0) tutoring artifacts, with Supabase logins, progress and assessments. Fork of the Cambridge site (creaitive-innovaitive/gcse-alevel-econ-cs-artifacts), A-Level Econ only. Live: https://creaitive-innovaitive.github.io/edexcel-econ-website/

This is the only Edexcel Economics site; all new work goes here. The old eunice-economics site is offline and its repo archived: do not edit it.

Own Supabase project (edexcel-econ, separate from the Cambridge site) with the same schema, subjects trimmed to `a-econ`. Same admin emails. Structure in `site_data.py` follows the 9EC0 spec: Themes 1 to 4 as sections, one chapter per x.y topic area. `Resources/` (spec, past papers, knowledge organisers, Hewison and Joad textbooks) is local only and gitignored: copyrighted.

- Build: `python3 build.py` (reads `site_data.py`, `artifacts_src/`, `assessments/`; writes `docs/`). Commit and push after every change.
- Push as creaitive-innovaitive without switching the global gh account:
  `git push -q "https://x-access-token:$(gh auth token --user creaitive-innovaitive)@github.com/creaitive-innovaitive/edexcel-econ-website.git" main`
- New artifact: put it in `artifacts_src/<slug>/`, register in `site_data.py` ARTIFACTS, build. `tools/artifact-kit` keeps only the shared lib and assemble script; its Cambridge page bodies were removed.
- Assessments: `assessments/<slug>.json` (MCQ, number, single key-term only; no written answers). Build writes `supabase/assessments_seed.sql`. Marking is server-side in `supabase/schema.sql`.
- Supabase SQL: Gary pastes `supabase/schema.sql` / `assessments_seed.sql` into the SQL Editor himself. Copy with `LC_ALL=en_US.UTF-8 pbcopy < file` (plain pbcopy garbles non-ASCII). Both files are safe to rerun.
- Model answers use hedged wording (could, may, likely to), not will/always/must, unless the question demands it.
- Admin emails: gary.byatt@danang.sis.edu.vn, gbyatt@gmail.com. Never commit passwords.

## Content status

Theme 3 reviews are written (3.1, 3.2, 3.3, 3.4 in four parts, 3.5, 3.6), all in the CS layout: Learn, Watch, Explore, Practise, Real world, Exam questions, Tips & keywords. `tools/artifact-kit/realworld.py` adds the Real world tab to t31 and t34 to t36 (t32 and t33 have it inline). The old 3.2/3.3 PDFs sit in `objectives-costs-downloads`. Target layout for every subject and level is the Cambridge A-Level CS artifact tab set. Exam technique pages and PDFs come from the old eunice-economics site. Model answers are original practice questions, not past-paper wording. Theme 1 reviews are all written (1.1 `t11`, 1.2 in three parts `t12a` to `t12c`, 1.3 `t13`, 1.4 `t14`), Real world tabs inline; their dates and figures were checked online in November 2026 (recheck before changing them). Theme 2 is complete: 2.1.1 (`t21a`, slug `measuring-economic-growth`), 2.1.2 (`t21b`, slug `inflation`), 2.1.3 (`t21c`, slug `employment-and-unemployment`) and 2.1.4 (`t21d`, slug `balance-of-payments`) and one review each for 2.2 to 2.6 (`t22` to `t26`); data as at December 2026. Theme 4 is still empty. Assessments need `supabase/assessments_seed.sql` pasted into the SQL Editor after each build that changes them.

Exam preparation has a third card, Writing clear answers (`wca` in the kit, slug `writing-clear-answers`, chapter `writing-skills`): point, target, steps, link back, with rewrites based on common student errors. Second resource `marked-essays` (kit `ess`, content in `tools/artifact-kit/ess_data.py`, build with `ess_build.py` then `assemble.py ess ...`): typed-up student answers (one tab each), anonymous, with marking and improved versions. Source scans live in /Users/garybyatt/Documents/Tutoring/Eunice/ (numbered dated subfolders); add a new tab by appending to ESSAYS.

Exam technique also has `quantitative-skills` (kit `qs`, Appendix 3 of the spec) and `exam-papers-guide` (kit `xpg`). A spec audit of Themes 1 to 3 was done in December 2026; Theme 4 and a Theme 2 past paper index remain.

Exam questions and model answers (all topic reviews) are full-mark exemplars written at about 1.2 minutes a mark, with mark-coloured paragraphs, short extracts on 8+ mark questions and hedged judgements. `tools/exam.py <file.txt>` rewrites a kit page's whole exam block from a text file (format in the script), then assemble and build. Model-answer diagrams are static SVG from `tools/examdiagrams.py` (one entry per page and question; running it redraws them in the kit pages). The kit `body.html` files are the source of truth.

## Past paper index

`tools/pastpapers_data.py` holds 77 Theme 1 and 89 Theme 3 questions from Papers 1 and 3 (2017 to 2025; a few shared questions appear under both): session, paper, question ref, marks, command word, spec ref, a plain-words summary, and examiner feedback where a 2020 report exists. `python3 tools/pastpapers.py` writes `artifacts_src/past-papers-*` (one per chapter plus a full index per theme). Descriptions are paraphrased on purpose: the papers are Pearson's and `Resources/` stays out of the repo. 1-mark multiple choice is excluded. Add 2026 papers by appending rows, rerunning the script and `python3 build.py`.
