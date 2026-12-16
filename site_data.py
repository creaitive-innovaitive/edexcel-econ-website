"""Course structure and artifact placement. Edit this file, run build.py, push."""

SITE_TITLE = "Edexcel A-Level Economics"
SITE_TAGLINE = "Interactive lessons, walkthroughs and revision activities for Pearson Edexcel A-Level Economics A (9EC0)."


def _ch(theme, n, title):
    return {"id": f"{theme}-{n}", "n": theme, "label": f"{theme}.{n}", "title": title, "group": None}


# Spec sub-units (Pearson Edexcel Economics A, 9EC0), one chapter per numbered topic area.
THEMES = [
    {
        "id": "theme-1", "n": 1, "title": "Introduction to markets and market failure",
        "chapters": [
            _ch(1, 1, "Nature of economics"),
            _ch(1, 2, "How markets work"),
            _ch(1, 3, "Market failure"),
            _ch(1, 4, "Government intervention"),
        ],
    },
    {
        "id": "theme-2", "n": 2, "title": "The UK economy: performance and policies",
        "chapters": [
            _ch(2, 1, "Measures of economic performance"),
            _ch(2, 2, "Aggregate demand (AD)"),
            _ch(2, 3, "Aggregate supply (AS)"),
            _ch(2, 4, "National income"),
            _ch(2, 5, "Economic growth"),
            _ch(2, 6, "Macroeconomic objectives and policy"),
        ],
    },
    {
        "id": "theme-3", "n": 3, "title": "Business behaviour and the labour market",
        "chapters": [
            _ch(3, 1, "Business growth"),
            _ch(3, 2, "Business objectives"),
            _ch(3, 3, "Revenue, costs and profits"),
            _ch(3, 4, "Market structures"),
            _ch(3, 5, "Labour market"),
            _ch(3, 6, "Government intervention"),
        ],
    },
    {
        "id": "theme-4", "n": 4, "title": "A global perspective",
        "chapters": [
            _ch(4, 1, "International economics"),
            _ch(4, 2, "Poverty and inequality"),
            _ch(4, 3, "Emerging and developing economies"),
            _ch(4, 4, "The financial sector"),
            _ch(4, 5, "The role of the state in the macroeconomy"),
        ],
    },
    {
        "id": "exam-prep", "n": 5, "title": "Exam preparation",
        "chapters": [
            {"id": "exam-technique", "n": None, "label": "★", "title": "Exam technique", "group": None},
            {"id": "paper-3", "n": None, "label": "★", "title": "Paper 3: synoptic investigation", "group": None},
            {"id": "writing-skills", "n": None, "label": "★", "title": "Writing clear answers", "group": None},
        ],
    },
]

# The course key stays "a-econ" so the shared Supabase roster (subjects, approvals, classes) works unchanged.
COURSES = {
    "a-econ": {
        "nav": "Economics", "title": "A-Level Economics", "kind": "sections", "accent": "plum",
        "blurb": "Pearson Edexcel Economics A (9EC0): four themes, a page for every topic area.",
        "sections": THEMES,
    },
}

# Retained so build.py keeps working; no public topic page on this site.
INVESTING = {"nav": "Investing", "title": "Investing", "accent": "green", "blurb": ""}

# Artifacts. 'src' is the folder under artifacts_src/. 'places' is a list of (course, chapter id) pairs;
# the first is the primary home (back link). 'role': "review" is the main chapter review (tracked on the
# Profile page); anything else is a supplementary resource. 'at': spec reference, e.g. "1.2.3".
A = "a-econ"
ARTIFACTS = [
    {"src": "nature-of-economics", "role": "review", "at": "1.1", "title": "Nature of Economics", "kind": "Interactive",
     "desc": "Spec 1.1: models and ceteris paribus, positive and normative statements, scarcity and opportunity cost, PPF labs, specialisation, money and economic systems.",
     "places": [(A, "1-1")]},
    {"src": "demand-and-elasticities", "role": "review", "at": "1.2.1", "title": "Demand and Elasticities", "kind": "Interactive",
     "desc": "Spec 1.2.1 to 1.2.3: rational choice, demand and diminishing marginal utility, and price, income and cross elasticities with revenue labs.",
     "places": [(A, "1-2")]},
    {"src": "supply-and-price-determination", "role": "review", "at": "1.2.4", "title": "Supply, Price Determination and the Price Mechanism", "kind": "Interactive",
     "desc": "Spec 1.2.4 to 1.2.7: supply and its elasticity, equilibrium, excess demand and supply, and rationing, signalling and incentives.",
     "places": [(A, "1-2")]},
    {"src": "surplus-taxes-behaviour", "role": "review", "at": "1.2.8", "title": "Surplus, Taxes, Subsidies and Consumer Behaviour", "kind": "Interactive",
     "desc": "Spec 1.2.8 to 1.2.10: consumer and producer surplus, tax and subsidy incidence with a live lab, and why consumers may not behave rationally.",
     "places": [(A, "1-2")]},
    {"src": "market-failure", "role": "review", "at": "1.3", "title": "Market Failure", "kind": "Interactive",
     "desc": "Spec 1.3: externality diagrams with welfare loss and gain, public goods and the free rider problem, and information gaps.",
     "places": [(A, "1-3")]},
    {"src": "government-intervention", "role": "review", "at": "1.4", "title": "Government Intervention", "kind": "Interactive",
     "desc": "Spec 1.4: taxes, subsidies, price controls, tradable permits, state provision, information and regulation, plus government failure.",
     "places": [(A, "1-4")]},

    {"src": "employment-and-unemployment", "role": "review", "at": "2.1.3", "title": "Employment and Unemployment", "kind": "Interactive",
     "desc": "Spec 2.1.3: ILO and claimant count measures, under-employment, inactivity, the causes of unemployment, migration and skills, and its effects.",
     "places": [(A, "2-1")]},
    {"src": "balance-of-payments", "role": "review", "at": "2.1.4", "title": "Balance of Payments", "kind": "Interactive",
     "desc": "Spec 2.1.4: the current account and its components, deficits and surpluses, links with other macroeconomic objectives and interconnectedness through trade.",
     "places": [(A, "2-1")]},
    {"src": "aggregate-demand", "role": "review", "at": "2.2", "title": "Aggregate Demand", "kind": "Interactive",
     "desc": "Spec 2.2: components of AD, consumption, investment, government spending, net trade, and shifts of the curve.",
     "places": [(A, "2-2")]},
    {"src": "aggregate-supply", "role": "review", "at": "2.3", "title": "Aggregate Supply", "kind": "Interactive",
     "desc": "Spec 2.3: short-run and long-run AS, what shifts each, and Keynesian and classical views.",
     "places": [(A, "2-3")]},
    {"src": "national-income", "role": "review", "at": "2.4", "title": "National Income", "kind": "Interactive",
     "desc": "Spec 2.4: the circular flow, injections and withdrawals, equilibrium output and the multiplier.",
     "places": [(A, "2-4")]},
    {"src": "economic-growth", "role": "review", "at": "2.5", "title": "Economic Growth", "kind": "Interactive",
     "desc": "Spec 2.5: causes of growth, output gaps, the trade cycle, and the benefits and costs of growth.",
     "places": [(A, "2-5")]},
    {"src": "macro-objectives-and-policy", "role": "review", "at": "2.6", "title": "Macroeconomic Objectives and Policies", "kind": "Interactive",
     "desc": "Spec 2.6: objectives, monetary and fiscal policy, supply-side policies, conflicts and the Phillips curve.",
     "places": [(A, "2-6")]},

    {"src": "business-objectives", "role": "review", "at": "3.2", "title": "Business Objectives", "kind": "Interactive",
     "desc": "Spec 3.2: profit, revenue and sales maximisation on one diagram, satisficing, and why managers and owners may want different things.",
     "places": [(A, "3-2")]},
    {"src": "revenues-costs-profits", "role": "review", "at": "3.3", "title": "Revenues, Costs and Profits", "kind": "Interactive",
     "desc": "Spec 3.3: TR, AR and MR, the cost curves and diminishing marginal productivity, LRAC and scale, normal and supernormal profit, and shut-down points.",
     "places": [(A, "3-3")]},
    {"src": "objectives-costs-downloads", "title": "Class Notes and Worksheets (3.2 and 3.3)", "kind": "Downloads", "at": "3.3.99",
     "desc": "Printable class notes, keywords and calculations worksheets, and exam questions with mark scheme points.",
     "places": [(A, "3-3"), (A, "3-2")]},

    {"src": "business-growth", "role": "review", "at": "3.1", "title": "Business Growth", "kind": "Interactive",
     "desc": "Spec 3.1: why firms stay small or grow, the principal-agent problem, organic and external growth, constraints and demergers, with diagram walkthroughs and exam practice.",
     "places": [(A, "3-1")]},
    {"src": "perfect-monopolistic-competition", "role": "review", "at": "3.4.1", "title": "Efficiency, Perfect Competition and Monopolistic Competition", "kind": "Interactive",
     "desc": "Spec 3.4.1 to 3.4.3: four kinds of efficiency, perfect competition from supernormal to normal profit, and monopolistic competition with long-run tangency.",
     "places": [(A, "3-4")]},
    {"src": "oligopoly", "role": "review", "at": "3.4.4", "title": "Oligopoly", "kind": "Interactive",
     "desc": "Spec 3.4.4: concentration ratios, collusion and cartels, a playable prisoner's dilemma, limit pricing and non-price competition.",
     "places": [(A, "3-4")]},
    {"src": "monopoly-price-discrimination", "role": "review", "at": "3.4.5", "title": "Monopoly and Price Discrimination", "kind": "Interactive",
     "desc": "Spec 3.4.5: monopoly equilibrium and deadweight loss, costs and benefits, natural monopoly and third-degree price discrimination with worked numbers.",
     "places": [(A, "3-4")]},
    {"src": "monopsony-contestability", "role": "review", "at": "3.4.6", "title": "Monopsony and Contestability", "kind": "Interactive",
     "desc": "Spec 3.4.6 and 3.4.7: monopsony in the labour market, a minimum wage lab, sunk costs, barriers to entry and hit-and-run entry.",
     "places": [(A, "3-4")]},
    {"src": "labour-market", "role": "review", "at": "3.5", "title": "The Labour Market", "kind": "Interactive",
     "desc": "Spec 3.5: derived demand and MRP, labour supply, immobility, wage determination, minimum wages and the elasticity of labour demand.",
     "places": [(A, "3-5")]},
    {"src": "government-intervention-competition", "role": "review", "at": "3.6", "title": "Government Intervention: Competition and Regulation", "kind": "Interactive",
     "desc": "Spec 3.6: merger control, price caps and profit regulation, privatisation, tendering, regulatory capture, with a price-cap lab and policy comparison.",
     "places": [(A, "3-6")]},

    {"src": "rail-natural-monopoly", "title": "Exam Question: Is the Rail Network a Natural Monopoly?", "kind": "Exam question", "at": "3.4.5",
     "desc": "Worked 12-mark data response (Edexcel 6d): mark split, using Extract A paragraph 3, the LRAC diagram, practice and a colour-coded model answer.",
     "places": [(A, "3-4")]},
    {"src": "past-papers-1-1", "title": "Past Papers: 1.1 Nature of economics", "kind": "Past papers", "at": "1.1.99",
     "desc": "11 Paper 1 and Paper 3 questions on this topic, 2017 to 2025, with marks, command words and where to find them.",
     "places": [(A, "1-1")]},
    {"src": "past-papers-1-2", "title": "Past Papers: 1.2 How markets work", "kind": "Past papers", "at": "1.2.99",
     "desc": "41 Paper 1 and Paper 3 questions on this topic, 2017 to 2025, with marks, command words and where to find them.",
     "places": [(A, "1-2")]},
    {"src": "past-papers-1-3", "title": "Past Papers: 1.3 Market failure", "kind": "Past papers", "at": "1.3.99",
     "desc": "12 Paper 1 and Paper 3 questions on this topic, 2017 to 2025, with marks, command words and where to find them.",
     "places": [(A, "1-3")]},
    {"src": "past-papers-1-4", "title": "Past Papers: 1.4 Government intervention", "kind": "Past papers", "at": "1.4.99",
     "desc": "13 Paper 1 and Paper 3 questions on this topic, 2017 to 2025, with marks, command words and where to find them.",
     "places": [(A, "1-4")]},
    {"src": "past-papers-theme-1", "title": "Theme 1 Past Paper Questions: Full Index", "kind": "Past papers",
     "desc": "All 77 Theme 1 questions from Papers 1 and 3 (2017 to 2025), filterable by topic, command word and marks.",
     "places": [(A, "exam-technique"), (A, "paper-3")]},
    {"src": "past-papers-3-1", "title": "Past Papers: 3.1 Business growth", "kind": "Past papers", "at": "3.1.99",
     "desc": "11 Paper 1 and Paper 3 questions on this topic, 2017 to 2025, with marks, command words and where to find them.",
     "places": [(A, "3-1")]},
    {"src": "past-papers-3-2", "title": "Past Papers: 3.2 Business objectives", "kind": "Past papers", "at": "3.2.99",
     "desc": "5 Paper 1 and Paper 3 questions on this topic, 2017 to 2025, with marks, command words and where to find them.",
     "places": [(A, "3-2")]},
    {"src": "past-papers-3-3", "title": "Past Papers: 3.3 Revenue, costs and profits", "kind": "Past papers", "at": "3.3.99",
     "desc": "18 Paper 1 and Paper 3 questions on this topic, 2017 to 2025, with marks, command words and where to find them.",
     "places": [(A, "3-3")]},
    {"src": "past-papers-3-4", "title": "Past Papers: 3.4 Market structures", "kind": "Past papers", "at": "3.4.99",
     "desc": "33 Paper 1 and Paper 3 questions on this topic, 2017 to 2025, with marks, command words and where to find them.",
     "places": [(A, "3-4")]},
    {"src": "past-papers-3-5", "title": "Past Papers: 3.5 Labour market", "kind": "Past papers", "at": "3.5.99",
     "desc": "14 Paper 1 and Paper 3 questions on this topic, 2017 to 2025, with marks, command words and where to find them.",
     "places": [(A, "3-5")]},
    {"src": "past-papers-3-6", "title": "Past Papers: 3.6 Government intervention", "kind": "Past papers", "at": "3.6.99",
     "desc": "8 Paper 1 and Paper 3 questions on this topic, 2017 to 2025, with marks, command words and where to find them.",
     "places": [(A, "3-6")]},
    {"src": "past-papers-theme-3", "title": "Theme 3 Past Paper Questions: Full Index", "kind": "Past papers",
     "desc": "All 89 Theme 3 questions from Papers 1 and 3 (2017 to 2025), filterable by topic, command word and marks.",
     "places": [(A, "exam-technique"), (A, "paper-3")]},

    {"src": "technique-command-words", "title": "Command Words and Mark Allocation", "kind": "Exam technique",
     "desc": "What each Edexcel command word asks for and how marks are split across knowledge, application, analysis and evaluation.",
     "places": [(A, "exam-technique")]},
    {"src": "technique-chain-of-reasoning", "title": "Chain of Reasoning", "kind": "Exam technique",
     "desc": "Build analysis one linked step at a time, spot the errors that lose marks, and practise ordering chains.",
     "places": [(A, "exam-technique")]},
    {"src": "technique-evaluation", "title": "Evaluation and Judgement", "kind": "Exam technique",
     "desc": "How to weigh arguments, use evaluation criteria and reach a justified judgement.",
     "places": [(A, "exam-technique"), (A, "paper-3")]},
    {"src": "technique-diagrams", "title": "Diagrams", "kind": "Exam technique",
     "desc": "Drawing and annotating the required diagrams so they earn application and analysis marks.",
     "places": [(A, "exam-technique")]},
    {"src": "technique-data-response", "title": "Data Response", "kind": "Exam technique",
     "desc": "Using extracts and figures: quoting, calculating and applying data in every answer.",
     "places": [(A, "exam-technique")]},
    {"src": "writing-clear-answers", "title": "Writing Clear Answers", "kind": "Exam technique",
     "desc": "Turn what you know into a short, connected chain: point, target, steps, link back. Before-and-after rewrites, practice and a checklist.",
     "places": [(A, "writing-skills")]},
    {"src": "marked-essays", "title": "Marked Essays and Improvements", "kind": "Exam technique",
     "desc": "Nine typed-up student answers with the marks earned and missed highlighted, then an improved version and why each change earns more.",
     "places": [(A, "writing-skills")]},
    {"src": "technique-25-mark-essays", "title": "25-Mark Essay Structure", "kind": "Exam technique",
     "desc": "Planning, paragraph structure and timing for the 25-mark extended response.",
     "places": [(A, "exam-technique"), (A, "paper-3")]},
]
