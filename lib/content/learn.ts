import type { Domain } from "../types";

export interface Lesson {
  id: string;
  title: string;
  minutes: number;
  body: string[];
  /** Practice questions drawn from the bank for this lesson */
  domain: Domain;
  skill?: string;
}

export interface CourseUnit {
  id: string;
  title: string;
  section: "rw" | "math";
  lessons: Lesson[];
}

export const COURSE: CourseUnit[] = [
  {
    id: "u-rw-craft", title: "Craft and Structure", section: "rw",
    lessons: [
      { id: "l-wic", title: "Words in context", minutes: 12, domain: "craft-structure", skill: "Words in Context", body: [
        "These questions give a short text with a blank and ask for the most logical and precise word.",
        "Cover the choices and predict your own word from clues in the text. Look for contrast words (although, however, but) and for explanations after colons.",
        "Then pick the choice closest to your prediction. Eliminate words that are too extreme or that fit the topic but not the logic of the sentence.",
      ] },
      { id: "l-structure", title: "Text structure and purpose", minutes: 10, domain: "craft-structure", skill: "Text Structure and Purpose", body: [
        "Ask what each sentence does: introduce a claim, give evidence, raise a counterpoint, or draw a conclusion.",
        "For purpose questions, summarise the whole text in a few words before reading the choices. Wrong answers often describe only one sentence or exaggerate the author’s attitude.",
      ] },
      { id: "l-cross", title: "Cross-text connections", minutes: 12, domain: "craft-structure", skill: "Cross-Text Connections", body: [
        "Summarise each text’s main claim separately. Then decide whether the second author would agree, disagree, or qualify the first author’s view.",
        "Correct answers are usually moderate: one author points to evidence the other overlooked, rather than calling the other completely wrong.",
      ] },
    ],
  },
  {
    id: "u-rw-info", title: "Information and Ideas", section: "rw",
    lessons: [
      { id: "l-central", title: "Central ideas and details", minutes: 10, domain: "information-ideas", skill: "Central Ideas and Details", body: [
        "The main idea covers the whole text, not a single detail. A good test: could the text’s title be this choice?",
        "For detail questions, find the exact line that supports your answer before choosing.",
      ] },
      { id: "l-evidence", title: "Command of evidence", minutes: 14, domain: "information-ideas", skill: "Command of Evidence (Textual)", body: [
        "Identify the precise claim. The right evidence supports that exact claim — not the general topic.",
        "For tables and graphs, check every number in the choice against the data, including years and units.",
      ] },
      { id: "l-inferences", title: "Inferences", minutes: 12, domain: "information-ideas", skill: "Inferences", body: [
        "The answer must follow logically from the text alone. Avoid choices that need outside knowledge or go beyond what is stated.",
      ] },
    ],
  },
  {
    id: "u-rw-conv", title: "Standard English Conventions", section: "rw",
    lessons: [
      { id: "l-boundaries", title: "Sentence boundaries", minutes: 15, domain: "conventions", skill: "Boundaries", body: [
        "Two independent clauses need a period, a semicolon, a colon, or a comma plus a FANBOYS conjunction (for, and, nor, but, or, yet, so).",
        "A comma alone between two independent clauses is a comma splice. Colons must follow a complete clause.",
        "Nonessential phrases are set off by matching punctuation on both sides: two commas, two dashes, or two parentheses.",
      ] },
      { id: "l-form", title: "Form, structure, and sense", minutes: 15, domain: "conventions", skill: "Form, Structure, and Sense", body: [
        "Find the real subject of the verb; ignore prepositional phrases such as “of the students.” Each, every, and neither are singular.",
        "An introductory modifier must be followed immediately by the noun it describes.",
      ] },
    ],
  },
  {
    id: "u-rw-expr", title: "Expression of Ideas", section: "rw",
    lessons: [
      { id: "l-transitions", title: "Transitions", minutes: 10, domain: "expression-ideas", skill: "Transitions", body: [
        "Decide the relationship between the sentences first: contrast (however), cause and effect (therefore), addition (moreover), or example (for instance).",
      ] },
      { id: "l-synthesis", title: "Rhetorical synthesis", minutes: 10, domain: "expression-ideas", skill: "Rhetorical Synthesis", body: [
        "Read the goal in the question before the notes. The correct choice accomplishes that goal; true but irrelevant facts are wrong.",
      ] },
    ],
  },
  {
    id: "u-m-alg", title: "Algebra", section: "math",
    lessons: [
      { id: "l-linear", title: "Linear equations and functions", minutes: 15, domain: "algebra", body: [
        "Slope = change in y ÷ change in x. In y = mx + b, m is the rate of change and b is the starting value.",
        "In word problems, the coefficient of the variable is a rate (per mile, per hour) and the constant is a fixed amount.",
      ] },
      { id: "l-systems", title: "Systems of equations", minutes: 15, domain: "algebra", skill: "Systems of linear equations", body: [
        "Use elimination when coefficients line up, substitution when one variable is already isolated.",
        "No solution: same slope, different intercept. Infinitely many solutions: one equation is a multiple of the other.",
      ] },
    ],
  },
  {
    id: "u-m-adv", title: "Advanced Math", section: "math",
    lessons: [
      { id: "l-quad", title: "Quadratics", minutes: 18, domain: "advanced-math", body: [
        "The vertex of y = ax² + bx + c is at x = −b/(2a).",
        "Discriminant b² − 4ac: positive → two real solutions, zero → one, negative → none.",
      ] },
      { id: "l-exp", title: "Exponential functions", minutes: 14, domain: "advanced-math", skill: "Nonlinear functions", body: [
        "Growth by r% per period: multiply by (1 + r/100). Decay by r%: multiply by (1 − r/100).",
        "Doubling every k years: P(t) = P₀ · 2^(t/k).",
      ] },
    ],
  },
  {
    id: "u-m-data", title: "Problem-Solving and Data Analysis", section: "math",
    lessons: [
      { id: "l-percent", title: "Percentages and ratios", minutes: 12, domain: "data-analysis", body: [
        "Percent change = (new − old) ÷ old × 100.",
        "Set up proportions with matching units on top and bottom.",
      ] },
      { id: "l-stats", title: "Statistics and probability", minutes: 14, domain: "data-analysis", body: [
        "Median of an even number of values: the mean of the two middle values.",
        "A random sample’s proportion estimates the population’s proportion.",
      ] },
    ],
  },
  {
    id: "u-m-geo", title: "Geometry and Trigonometry", section: "math",
    lessons: [
      { id: "l-circles", title: "Circles", minutes: 14, domain: "geometry-trig", skill: "Circles", body: [
        "Circle equation: (x − h)² + (y − k)² = r². Complete the square to find the center and radius.",
        "Arc length = (angle/360) × 2πr.",
      ] },
      { id: "l-trig", title: "Right triangles and trigonometry", minutes: 14, domain: "geometry-trig", skill: "Right triangles and trigonometry", body: [
        "SOH-CAH-TOA. sin θ = cos(90° − θ).",
        "Know the 3-4-5 and 5-12-13 triangles, and 30-60-90 and 45-45-90 ratios.",
      ] },
    ],
  },
];

export interface Guide {
  id: string;
  title: string;
  summary: string;
  minutes: number;
  sections: { heading: string; paragraphs: string[] }[];
}

export const GUIDES: Guide[] = [
  {
    id: "format", title: "How the digital SAT is structured", minutes: 5,
    summary: "Sections, modules, timing and what adaptive testing means.",
    sections: [
      { heading: "Two sections, four modules", paragraphs: [
        "The digital SAT has a Reading and Writing section and a Math section. Each section is split into two modules.",
        "Reading and Writing: 2 modules of 27 questions, 32 minutes each. Math: 2 modules of 22 questions, 35 minutes each.",
      ] },
      { heading: "Adaptive modules", paragraphs: [
        "The second module of each section adapts to how you did on the first. Do well on Module 1 and you get a harder Module 2, which is needed for the top scores; otherwise you get an easier Module 2, which limits the highest possible section score.",
        "ACAPG practice tests work the same way: after Module 1, you are routed to an easier or harder Module 2 automatically. Your results page shows which route you took. The College Board does not publish its exact routing rule, so the app uses an adjustable approximation (60% correct on Module 1 by default).",
      ] },
    ],
  },
  {
    id: "scoring", title: "Understanding your score", minutes: 4,
    summary: "How section scores combine, and how ACAPG estimates them.",
    sections: [
      { heading: "Official scoring", paragraphs: [
        "Each section is scored from 200 to 800, for a total of 400 to 1600. The official scale is set by the College Board for each test form.",
      ] },
      { heading: "ACAPG estimates", paragraphs: [
        "ACAPG converts the share of correct answers in each section to a scaled score and rounds to the nearest 10. On the harder Module 2 route the range is 200–800; on the easier route the top of the range is lower (650 by default). These numbers are labelled “estimated” everywhere in the app.",
      ] },
    ],
  },
  {
    id: "pacing", title: "Pacing and time management", minutes: 6,
    summary: "How long to spend per question and when to move on.",
    sections: [
      { heading: "Average time per question", paragraphs: [
        "Reading and Writing allows about 71 seconds per question; Math about 95 seconds.",
        "If a question takes more than twice the average, mark it for review and move on. Every question is worth the same in the raw count.",
      ] },
      { heading: "Never leave blanks", paragraphs: ["There is no penalty for wrong answers, so answer every question before time runs out."] },
    ],
  },
  {
    id: "study-plan", title: "Building a 6-week study plan", minutes: 7,
    summary: "A weekly routine combining full tests, targeted practice and review.",
    sections: [
      { heading: "Week by week", paragraphs: [
        "Week 1: take a full practice test to set a baseline. Weeks 2–5: two problem sets per weak domain each week, daily vocabulary, and one timed module on weekends. Week 6: a final full test and light review.",
      ] },
      { heading: "Review is where improvement happens", paragraphs: ["For every missed question, write down why the right answer is right and why your answer was wrong. Save tricky questions to revisit."] },
    ],
  },
];
