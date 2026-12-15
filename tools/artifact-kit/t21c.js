/* ---------- the labour force picture ---------- */
(function () {
  const box = (x, w, cls, title, sub) => SV.rect(x, 120, w, 90, cls) + SV.text(x + w / 2, 158, title, "lbl bd", { "text-anchor": "middle" }) + SV.text(x + w / 2, 182, sub, "sm", { "text-anchor": "middle" });
  const brace = (x1, x2, y, txt) => SV.line(x1, y, x2, y, "c1") + SV.line(x1, y - 7, x1, y + 7, "c1") + SV.line(x2, y - 7, x2, y + 7, "c1") + SV.text((x1 + x2) / 2, y - 12, txt, "lbl bd", { "text-anchor": "middle" });
  $("#forceStatic").innerHTML = brace(20, 740, 40, "Population of working age") + brace(20, 530, 95, "Labour force (economically active)")
    + box(20, 380, "f1", "Employed", "full-time, part-time, self-employed") + box(400, 130, "f2", "Unemployed", "seeking work") + box(540, 200, "f4", "Inactive", "not seeking or not available")
    + SV.text(380, 250, "People flow between all three groups: hiring, job loss, leaving and joining the labour force.", "sm", { "text-anchor": "middle" });
})();

/* ---------- AD/AS ---------- */
const PA = Plot({ xmax: 110, ymax: 110, xl: "Real GDP", yl: "Price level" });
const SRAS = (x) => 10 + 0.8 * x, AD = (s) => (x) => 90 + s - 0.8 * x;
function adPic(shift) {
  const y = (80 + shift) / 1.6, p = SRAS(y);
  let o = PA.axes() + PA.seg(50, 0, 50, 100, "c3") + PA.label(50, 104, "LRAS", "lbl bd t3", "middle") + PA.curve(SRAS, "c3") + PA.label(96, SRAS(96) + 7, "SRAS", "lbl bd t3", "end")
    + PA.curve(AD(0), "c1") + PA.label(96, AD(0)(96) + 7, "AD1", "lbl bd t1") + PA.guide(50, 50) + PA.dot(50, 50) + PA.tx(50, "Yfe") + PA.ty(50, "P1");
  if (shift < -3) o += PA.curve(AD(shift), "c4") + PA.label(10, AD(shift)(10) - 7, "AD2", "lbl bd t4") + PA.guide(y, p) + PA.dot(y, p, "dot4") + PA.tx(y, "Y2") + PA.ty(p, "P2")
    + PA.seg(y, 5, 50, 5, "c2") + PA.label(Math.min((y + 50) / 2, 43), 11, "output gap", "lbl bd t2", "middle");
  return o;
}
$("#adStatic").innerHTML = adPic(-28);

/* ---------- labour market ---------- */
const PW = Plot({ xmax: 110, ymax: 110, xl: "Quantity of labour", yl: "Real wage" });
const DL = (s) => (x) => 90 + s - 0.8 * x, SL = (x) => 10 + 0.8 * x;
function wagePic(w, shift = 0) {
  const we = 50 + shift / 2, qe = (80 + shift) / 1.6, qd = (90 + shift - w) / 0.8, qs = (w - 10) / 0.8;
  let o = PW.axes() + PW.curve(SL, "c3") + PW.label(96, SL(96) + 6, "SL", "lbl bd t3", "end") + PW.curve(DL(0), "c1") + PW.label(96, DL(0)(96) + 7, "DL1", "lbl bd t1");
  if (shift < -3) o += PW.curve(DL(shift), "c4") + PW.label(10, DL(shift)(10) - 7, "DL2", "lbl bd t4");
  if (w > we + 1) o += PW.seg(0, w, 108, w, "c2") + PW.ty(w, "W1") + PW.guide(qd, w) + PW.guide(qs, w) + PW.dot(qd, w, "dot2", 5) + PW.dot(qs, w, "dot2", 5) + PW.tx(qd, "Qd") + PW.tx(qs, "Qs")
    + PW.label((qd + qs) / 2, w + 7, "unemployment", "lbl bd t2", "middle");
  else o += PW.guide(qe, we) + PW.dot(qe, we) + PW.ty(we, "We") + PW.tx(qe, "Qe");
  return o;
}
$("#wageStatic").innerHTML = wagePic(66);

/* ---------- watch ---------- */
Lib.stepper($("#stA"), { w: 760, h: 400, label: "A fall in aggregate demand", base: { s: 0 }, draw: (s) => adPic(s.s), steps: [
  { cap: "The economy is at full employment: AD1 meets SRAS at Yfe.", s: {} },
  { cap: "Confidence falls. Households and firms spend less and AD begins to shift left.", s: { s: -16 } },
  { cap: "Real output falls to Y2, below Yfe. Firms need fewer workers: <b>demand-deficient unemployment</b>.", s: { s: -28 } },
  { cap: "Lost incomes cut spending again (the multiplier), so the output gap may widen further.", s: { s: -40 } },
] });
Lib.stepper($("#stB"), { w: 760, h: 400, label: "Sticky real wage", base: { w: 50, d: 0 }, draw: (s) => wagePic(Math.round(s.w), s.d), steps: [
  { cap: "The labour market clears at We.", s: {} },
  { cap: "Demand for labour falls. A flexible wage would drop to the new equilibrium.", s: { w: 34, d: -32 } },
  { cap: "If contracts or a wage floor hold the real wage at W1, firms hire only Qd while Qs want work.", s: { w: 50, d: -32 } },
  { cap: "The gap Qs − Qd is unemployment caused by <b>real wage inflexibility</b>, here alongside weaker demand.", s: {} },
] });

/* ---------- explore: rates ---------- */
const LF = { e: 33, u: 1.6, i: 9 };
function rates() {
  const lf = LF.e + LF.u, pop = lf + LF.i;
  $("#rateOut").innerHTML = `Labour force <b>${Lib.fmtN(lf, 1)}m</b>, population <b>${Lib.fmtN(pop, 1)}m</b>.<br>Unemployment rate <b>${Lib.fmtN(100 * LF.u / lf, 1)}%</b> · Employment rate <b>${Lib.fmtN(100 * LF.e / pop, 1)}%</b> · Inactivity rate <b>${Lib.fmtN(100 * LF.i / pop, 1)}%</b>`;
}
const mk = (el, id, label, k, min, max) => Lib.slider($(el), { id, label, min, max, step: 0.1, value: LF[k], fmt: (v) => v.toFixed(1) + "m", onInput: (v) => { LF[k] = v; rates(); } });
const sE = mk("#slE", "lfe", "Employed ", "e", 28, 38), sU = mk("#slU", "lfu", "Unemployed ", "u", 0.5, 5), sI = mk("#slI", "lfi", "Inactive ", "i", 6, 13);
[["Start", 33, 1.6, 9], ["Jobseekers give up", 33, 1.1, 9.5], ["Recession", 31.8, 2.8, 9], ["Students and carers start looking", 33, 2.4, 8.2], ["Hiring boom", 34, 1.2, 8.4]].forEach(([t, e, u, i]) => {
  const b = document.createElement("button"); b.className = "b"; b.type = "button"; b.textContent = t;
  b.onclick = () => { sE.set(e); sU.set(u); sI.set(i); }; $("#scen").appendChild(b);
});

/* ---------- explore: wage floor ---------- */
Lib.slider($("#slW"), { id: "wfloor", label: "Wage floor ", min: 30, max: 80, step: 2, value: 40, fmt: (v) => "£" + v, onInput: (w) => {
  $("#wSvg").innerHTML = wagePic(w);
  const qd = (90 - w) / 0.8, qs = (w - 10) / 0.8;
  $("#wOut").innerHTML = w <= 50 ? "The floor is not binding: the market wage stays at £50 and 50 workers are hired."
    : `Firms hire <b>${Lib.fmtN(qd, 1)}</b>, ${Lib.fmtN(qs, 1)} want to work: unemployment of <b>${Lib.fmtN(qs - qd, 1)}</b>. Jobs lost compared with equilibrium: ${Lib.fmtN(50 - qd, 1)}; the rest are new entrants.`;
} });

/* ---------- practise ---------- */
Lib.classify($("#cl1"), { prompt: "How would the Labour Force Survey count each person?", buckets: [{ label: "Employed" }, { label: "Unemployed" }, { label: "Inactive" }], items: [
  { text: "Works 8 paid hours a week and wants more", b: 0 }, { text: "Self-employed plumber", b: 0 }, { text: "A full-time worker on paid holiday", b: 0 },
  { text: "Redundant, applied for jobs last week, can start now", b: 1 }, { text: "School leaver searching and free to start", b: 1 }, { text: "Has a job offer starting next month and is not yet working", b: 1 },
  { text: "Full-time student not looking for work", b: 2 }, { text: "Gave up searching because there seem to be no jobs", b: 2 }, { text: "Cares for a relative and is not available", b: 2 }, { text: "Retired at 60 and not looking", b: 2 },
] });
Lib.classify($("#cl2"), { prompt: "Sort each case by its main cause.", buckets: [{ label: "Structural" }, { label: "Frictional" }, { label: "Seasonal" }, { label: "Demand-deficient" }, { label: "Real wage inflexibility" }], items: [
  { text: "Checkout staff replaced by self-service machines lack skills for new roles", b: 0 }, { text: "A shipyard town has vacancies only in software 200 miles away", b: 0 },
  { text: "A nurse is between leaving one hospital and joining another", b: 1 }, { text: "A graduate spends two months choosing between employers", b: 1 },
  { text: "A ski instructor has no work in summer", b: 2 }, { text: "Fruit pickers are laid off after the harvest", b: 2 },
  { text: "Builders lose jobs as a recession cuts new orders", b: 3 }, { text: "Car dealers cut staff as household spending falls across the economy", b: 3 },
  { text: "A pay floor above the market rate leaves more applicants than posts", b: 4 }, { text: "A fixed pay agreement stops wages adjusting and firms hire fewer", b: 4 },
] });
Lib.match($("#m1"), { prompt: "Match each term to its meaning.", pairs: [
  ["Under-employment", "In work but wanting more hours or better use of skills"],
  ["Discouraged worker", "Has stopped searching in the belief there is no suitable job"],
  ["Occupational immobility", "Lacks the skills to move to a different type of job"],
  ["Geographical immobility", "Cannot easily move to where the jobs are"],
  ["Hysteresis", "Past unemployment raises future unemployment as skills fade"],
  ["Claimant count", "People claiming benefits because they are out of work"],
] });
Lib.order($("#o1"), { prompt: "Order the chain of reasoning.", items: [
  "Higher interest rates raise the cost of borrowing",
  "Consumption and investment fall, so AD shifts left",
  "Firms see sales and output fall",
  "Derived demand for labour falls and redundancies may follow",
  "Household incomes and tax revenue fall",
  "Spending falls again, which may deepen unemployment",
], done: "This is demand-deficient unemployment with a multiplier effect." });
Lib.calc($("#ca1"), { qs: [
  { q: "Employed 28.5 million, unemployed 1.5 million. Calculate the unemployment rate.", a: 5, unit: "%", sol: "1.5 ÷ 30 × 100 = <b>5%</b>" },
  { q: "The working-age population is 40 million and 31 million are employed. Calculate the employment rate.", a: 77.5, unit: "%", sol: "31 ÷ 40 × 100 = <b>77.5%</b>" },
  { q: "Using the same population, 31 million are employed and 1 million unemployed. Calculate the inactivity rate.", a: 20, unit: "%", sol: "Inactive = 40 − 32 = 8. 8 ÷ 40 × 100 = <b>20%</b>" },
  { q: "The labour force is 25 million and the unemployment rate is 6%. How many are unemployed, in millions?", a: 1.5, unit: "million", sol: "0.06 × 25 = <b>1.5 million</b>" },
  { q: "There are 19 million employed and 1 million unemployed. 200,000 unemployed people stop looking. Calculate the new unemployment rate to one decimal place.", a: 4.0, tol: 0.05, unit: "%", sol: "Unemployed 0.8m, labour force 19.8m. 0.8 ÷ 19.8 × 100 = <b>4.0%</b>, down from 5% with no new jobs." },
] });
Lib.quiz($("#qz1"), { qs: [
  { q: "Which person is unemployed on the ILO measure?", opts: ["A student not seeking work", "Someone who looked last week and can start now", "A part-time worker wanting more hours", "A retired person"], a: 1, why: "They are without work, seeking and available." },
  { q: "The labour force is:", opts: ["Everyone over 16", "Employed plus unemployed", "Employed only", "Unemployed plus inactive"], a: 1, why: "The inactive are excluded." },
  { q: "A part-time worker who wants a full-time job is:", opts: ["Unemployed", "Inactive", "Under-employed", "Frictionally unemployed"], a: 2, why: "They are employed but want more hours." },
  { q: "Discouraged workers leaving the labour force are likely to:", opts: ["Raise the unemployment rate", "Lower the unemployment rate", "Raise the employment rate", "Lower inactivity"], a: 1, why: "They are no longer counted as unemployed." },
  { q: "An advantage of the claimant count is that it:", opts: ["Counts all jobseekers", "Is available quickly and cheaply", "Allows easy international comparison", "Measures under-employment"], a: 1, why: "It comes from benefit records." },
  { q: "Unemployment from the decline of an industry is:", opts: ["Seasonal", "Frictional", "Structural", "Cyclical"], a: 2, why: "Skills and locations no longer match the jobs." },
  { q: "Cyclical unemployment is most likely to be reduced by:", opts: ["Higher interest rates", "Expansionary demand policy", "A higher minimum wage", "Higher income tax"], a: 1, why: "It raises AD and derived demand for labour." },
  { q: "Real wage inflexibility creates unemployment when the wage is:", opts: ["Below equilibrium", "Held above equilibrium", "At equilibrium", "Rising with productivity"], a: 1, why: "Supply of labour exceeds demand." },
  { q: "A government cost of higher unemployment is:", opts: ["Higher tax revenue", "Lower benefit spending", "A larger budget deficit", "Higher inflation"], a: 2, why: "Revenue falls while spending rises." },
] });
Lib.cards($("#fc1"), { cards: [
  ["Unemployment", "Being without work, able and available to work, and actively seeking it."],
  ["Labour force", "The employed plus the unemployed."],
  ["Economically inactive", "Of working age but not working and not seeking or not available."],
  ["ILO unemployment", "Survey measure: without a job, sought in the last 4 weeks, can start in 2."],
  ["Claimant count", "Number claiming out-of-work benefits."],
  ["Under-employment", "In work but wanting more hours or work that uses skills better."],
  ["Structural unemployment", "Mismatch of skills or location after long-run change."],
  ["Frictional unemployment", "Time between jobs or entering work."],
  ["Seasonal unemployment", "Caused by changes in demand through the year."],
  ["Demand-deficient unemployment", "Caused by a lack of aggregate demand; also called cyclical."],
  ["Real wage inflexibility", "Real wages stay above the market-clearing level."],
  ["Occupational immobility", "Difficulty moving between types of job."],
  ["Geographical immobility", "Difficulty moving to where jobs are."],
  ["Net migration", "Immigration minus emigration."],
  ["Hysteresis", "Unemployment today raises the likelihood of unemployment later."],
  ["Full employment", "No demand-deficient unemployment; some other unemployment remains."],
] });
