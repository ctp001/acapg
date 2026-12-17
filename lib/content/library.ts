import type { Domain } from "../types";
import { VOCAB, type VocabWord } from "./vocab";

/** Cover colours for the generated book covers, one per SAT domain. */
/* màu bìa nhuộm kiểu xưa: chàm, mận, son đất, rêu */
export const DOMAIN_COVER: Record<Domain | "foundations" | "strategy", string> = {
  foundations: "#2b3a55",
  "information-ideas": "#2f4a6b",
  "craft-structure": "#6b2f3a",
  "expression-ideas": "#9c4a2a",
  conventions: "#4f6b45",
  algebra: "#2f4a6b",
  "advanced-math": "#6b2f3a",
  "data-analysis": "#9c4a2a",
  "geometry-trig": "#4f6b45",
  strategy: "#4a260b",
};

/* ------------------------------------------------------------------ */
/* Reference sheets                                                    */
/* ------------------------------------------------------------------ */

export interface RefRow { term: string; detail: string }
export interface RefSheet {
  id: string;
  title: string;
  subtitle: string;
  section: "math" | "rw" | "test";
  groups: { heading: string; rows: RefRow[] }[];
}

export const REFERENCE_SHEETS: RefSheet[] = [
  {
    id: "math-formulas", title: "SAT Math formula sheet", subtitle: "Area, volume, triangles and circles", section: "math",
    groups: [
      { heading: "Area and perimeter", rows: [
        { term: "Rectangle", detail: "A = lw,  P = 2l + 2w" },
        { term: "Triangle", detail: "A = ½bh" },
        { term: "Trapezoid", detail: "A = ½(b₁ + b₂)h" },
        { term: "Circle", detail: "A = πr²,  C = 2πr" },
      ] },
      { heading: "Volume", rows: [
        { term: "Rectangular prism", detail: "V = lwh" },
        { term: "Cylinder", detail: "V = πr²h" },
        { term: "Sphere", detail: "V = (4/3)πr³" },
        { term: "Cone", detail: "V = (1/3)πr²h" },
        { term: "Pyramid", detail: "V = (1/3)lwh" },
      ] },
      { heading: "Triangles", rows: [
        { term: "Pythagorean theorem", detail: "a² + b² = c²" },
        { term: "30°-60°-90°", detail: "sides x, x√3, 2x" },
        { term: "45°-45°-90°", detail: "sides s, s, s√2" },
        { term: "Angle sum", detail: "The angles of a triangle add up to 180°" },
        { term: "Similar triangles", detail: "Corresponding sides are proportional; corresponding angles are equal" },
      ] },
      { heading: "Circles and angles", rows: [
        { term: "Full circle", detail: "360° = 2π radians" },
        { term: "Arc length", detail: "s = rθ (θ in radians) = (θ/360)·2πr (θ in degrees)" },
        { term: "Sector area", detail: "(θ/360)·πr² (θ in degrees)" },
        { term: "Circle equation", detail: "(x − h)² + (y − k)² = r², centre (h, k), radius r" },
      ] },
    ],
  },
  {
    id: "algebra", title: "Algebra and functions", subtitle: "Lines, quadratics, exponents", section: "math",
    groups: [
      { heading: "Linear", rows: [
        { term: "Slope", detail: "m = (y₂ − y₁) / (x₂ − x₁)" },
        { term: "Slope-intercept form", detail: "y = mx + b" },
        { term: "Point-slope form", detail: "y − y₁ = m(x − x₁)" },
        { term: "Standard form", detail: "Ax + By = C, slope = −A/B" },
        { term: "Parallel / perpendicular", detail: "Same slope / slopes multiply to −1" },
        { term: "Systems", detail: "No solution: same slope, different intercept. Infinitely many: same line" },
      ] },
      { heading: "Quadratics", rows: [
        { term: "Quadratic formula", detail: "x = (−b ± √(b² − 4ac)) / 2a" },
        { term: "Discriminant", detail: "b² − 4ac > 0: two real roots; = 0: one; < 0: none" },
        { term: "Vertex form", detail: "y = a(x − h)² + k, vertex (h, k)" },
        { term: "Vertex x-coordinate", detail: "x = −b / 2a" },
        { term: "Sum and product of roots", detail: "sum = −b/a, product = c/a" },
      ] },
      { heading: "Exponents and growth", rows: [
        { term: "Product / quotient", detail: "xᵃ·xᵇ = xᵃ⁺ᵇ,  xᵃ / xᵇ = xᵃ⁻ᵇ" },
        { term: "Power / fraction", detail: "(xᵃ)ᵇ = xᵃᵇ,  x^(a/b) = ᵇ√(xᵃ)" },
        { term: "Negative / zero", detail: "x⁻ᵃ = 1/xᵃ,  x⁰ = 1" },
        { term: "Exponential growth", detail: "y = a(1 + r)ᵗ" },
        { term: "Exponential decay", detail: "y = a(1 − r)ᵗ" },
      ] },
      { heading: "Coordinate geometry", rows: [
        { term: "Distance", detail: "d = √((x₂ − x₁)² + (y₂ − y₁)²)" },
        { term: "Midpoint", detail: "((x₁ + x₂)/2, (y₁ + y₂)/2)" },
      ] },
    ],
  },
  {
    id: "data", title: "Statistics and probability", subtitle: "Centre, spread, percentages", section: "math",
    groups: [
      { heading: "Centre and spread", rows: [
        { term: "Mean", detail: "Sum of values ÷ number of values" },
        { term: "Median", detail: "Middle value in order (average of the two middle values if even)" },
        { term: "Range", detail: "Maximum − minimum" },
        { term: "Standard deviation", detail: "How far values typically are from the mean; more spread = larger" },
        { term: "Outliers", detail: "Move the mean much more than the median" },
      ] },
      { heading: "Percentages and rates", rows: [
        { term: "Percent change", detail: "(new − old) / old × 100%" },
        { term: "Increase by p%", detail: "multiply by (1 + p/100)" },
        { term: "Decrease by p%", detail: "multiply by (1 − p/100)" },
        { term: "Unit conversion", detail: "Multiply by fractions equal to 1 so unwanted units cancel" },
      ] },
      { heading: "Probability and samples", rows: [
        { term: "Probability", detail: "favourable outcomes / total outcomes" },
        { term: "Conditional probability", detail: "Use only the row or column you are given in a two-way table" },
        { term: "Random sample", detail: "Results can be generalised to the population sampled" },
        { term: "Random assignment", detail: "Needed to conclude cause and effect" },
        { term: "Margin of error", detail: "Larger samples give a smaller margin of error" },
      ] },
    ],
  },
  {
    id: "trig", title: "Trigonometry", subtitle: "Right triangles and radians", section: "math",
    groups: [
      { heading: "Right-triangle ratios", rows: [
        { term: "sin θ", detail: "opposite / hypotenuse" },
        { term: "cos θ", detail: "adjacent / hypotenuse" },
        { term: "tan θ", detail: "opposite / adjacent" },
        { term: "Complementary angles", detail: "sin x° = cos(90° − x°)" },
      ] },
      { heading: "Radians and the unit circle", rows: [
        { term: "Degrees to radians", detail: "multiply by π/180" },
        { term: "Radians to degrees", detail: "multiply by 180/π" },
        { term: "30° = π/6", detail: "sin = 1/2, cos = √3/2" },
        { term: "45° = π/4", detail: "sin = cos = √2/2" },
        { term: "60° = π/3", detail: "sin = √3/2, cos = 1/2" },
      ] },
    ],
  },
  {
    id: "desmos", title: "Desmos shortcuts", subtitle: "Faster answers with the graphing calculator", section: "math",
    groups: [
      { heading: "Solving", rows: [
        { term: "Solve an equation", detail: "Graph each side as y = … and click the intersection" },
        { term: "Zeros", detail: "Graph the function and click where it crosses the x-axis" },
        { term: "Systems", detail: "Type both equations; the intersection is the solution" },
        { term: "Vertex", detail: "Graph the quadratic and click the turning point" },
      ] },
      { heading: "Data", rows: [
        { term: "Table", detail: "Add a table, enter x₁ and y₁ values" },
        { term: "Linear regression", detail: "y₁ ~ mx₁ + b" },
        { term: "Exponential regression", detail: "y₁ ~ a·bˣ¹" },
        { term: "Mean / median", detail: "mean([…]), median([…]), stdev([…])" },
      ] },
      { heading: "Unknown constants", rows: [
        { term: "Sliders", detail: "Type a letter like k and add a slider to see how the graph changes" },
        { term: "Check answers", detail: "Plug each answer choice in and look for the one that works" },
      ] },
    ],
  },
  {
    id: "punctuation", title: "Punctuation rules", subtitle: "Boundaries questions", section: "rw",
    groups: [
      { heading: "Joining clauses", rows: [
        { term: "Period or semicolon", detail: "Independent clause ; independent clause" },
        { term: "Comma + FANBOYS", detail: "Independent clause, and/but/so/or/for/nor/yet independent clause" },
        { term: "Comma splice", detail: "Two independent clauses joined by a comma alone is wrong" },
        { term: "Conjunctive adverb", detail: "…clause; however, clause… (not a comma before however)" },
      ] },
      { heading: "Colons and dashes", rows: [
        { term: "Colon", detail: "Comes after a complete sentence; introduces a list, explanation or example" },
        { term: "Single dash", detail: "Works like a colon" },
        { term: "Paired dashes", detail: "Set off extra information, like paired commas" },
      ] },
      { heading: "Commas", rows: [
        { term: "Non-essential information", detail: "Use matching punctuation on both sides: two commas, two dashes or two parentheses" },
        { term: "No comma", detail: "Between subject and verb, between verb and object, or before a that-clause" },
        { term: "Lists", detail: "Commas between items; semicolons if the items already contain commas" },
      ] },
      { heading: "Apostrophes", rows: [
        { term: "Singular possessive", detail: "the scientist’s data" },
        { term: "Plural possessive", detail: "the scientists’ data" },
        { term: "its / it’s", detail: "its = belonging to it; it’s = it is" },
      ] },
    ],
  },
  {
    id: "grammar", title: "Grammar essentials", subtitle: "Form, structure, and sense", section: "rw",
    groups: [
      { heading: "Agreement", rows: [
        { term: "Subject-verb", detail: "Find the real subject; ignore prepositional phrases in between" },
        { term: "Pronoun-antecedent", detail: "Singular noun → it/its; plural noun → they/their" },
        { term: "Collective nouns", detail: "team, committee, group are usually singular" },
      ] },
      { heading: "Verbs", rows: [
        { term: "Tense", detail: "Match the time frame set by the rest of the passage" },
        { term: "Present perfect", detail: "has/have + past participle: started in the past, still relevant" },
        { term: "Past perfect", detail: "had + past participle: earlier of two past events" },
      ] },
      { heading: "Modifiers", rows: [
        { term: "Dangling modifier", detail: "The noun right after the comma must be the one doing the action" },
        { term: "Example", detail: "Walking home, the rain soaked Mia ✗ → Walking home, Mia was soaked by the rain ✓" },
      ] },
    ],
  },
  {
    id: "transitions", title: "Transition words", subtitle: "Grouped by what they signal", section: "rw",
    groups: [
      { heading: "By function", rows: [
        { term: "Contrast", detail: "however, nevertheless, in contrast, still, by contrast, on the other hand" },
        { term: "Addition", detail: "moreover, furthermore, additionally, in addition, likewise, similarly" },
        { term: "Cause and effect", detail: "therefore, thus, consequently, as a result, accordingly, hence" },
        { term: "Example", detail: "for example, for instance, specifically, in particular" },
        { term: "Sequence", detail: "first, next, then, subsequently, finally, meanwhile" },
        { term: "Emphasis", detail: "in fact, indeed, notably, above all" },
        { term: "Conclusion", detail: "in conclusion, ultimately, in short, overall" },
        { term: "Concession", detail: "admittedly, granted, of course, although" },
      ] },
      { heading: "Strategy", rows: [
        { term: "Step 1", detail: "Read the sentences before and after the blank" },
        { term: "Step 2", detail: "Decide the relationship: same direction, opposite, cause, example" },
        { term: "Step 3", detail: "Pick the transition from that group; two choices from the same group are both wrong" },
      ] },
    ],
  },
  {
    id: "rw-types", title: "Reading & Writing question types", subtitle: "What each type asks and how to attack it", section: "rw",
    groups: [
      { heading: "Craft and Structure", rows: [
        { term: "Words in Context", detail: "Predict a word from the clues, then match" },
        { term: "Text Structure and Purpose", detail: "Ask what the sentence or text does, not what it says" },
        { term: "Cross-Text Connections", detail: "Find how Text 2’s author would respond to Text 1’s claim" },
      ] },
      { heading: "Information and Ideas", rows: [
        { term: "Central Ideas and Details", detail: "The answer covers the whole text, not one detail" },
        { term: "Command of Evidence", detail: "Find the claim first, then the data that directly supports or weakens it" },
        { term: "Inferences", detail: "Pick the conclusion that must be true from the text" },
      ] },
      { heading: "Expression of Ideas", rows: [
        { term: "Rhetorical Synthesis", detail: "Read the goal in the question; ignore notes that do not serve it" },
        { term: "Transitions", detail: "Identify the logical relationship between sentences" },
      ] },
    ],
  },
];

/* ------------------------------------------------------------------ */
/* Recommended reading (all public domain)                             */
/* ------------------------------------------------------------------ */

export interface Book {
  title: string;
  author: string;
  year: string;
  kind: "fiction" | "nonfiction";
  /** Cover colour */
  color: string;
}

export const READING: Book[] = [
  { title: "Crime and Punishment", author: "Fyodor Dostoevsky", year: "1866", kind: "fiction", color: "#3d4a63" },
  { title: "Heart of Darkness", author: "Joseph Conrad", year: "1899", kind: "fiction", color: "#2e3b2f" },
  { title: "Wuthering Heights", author: "Emily Brontë", year: "1847", kind: "fiction", color: "#4b3a5a" },
  { title: "Frankenstein", author: "Mary Shelley", year: "1818", kind: "fiction", color: "#33474d" },
  { title: "Pride and Prejudice", author: "Jane Austen", year: "1813", kind: "fiction", color: "#7a3b4a" },
  { title: "Jane Eyre", author: "Charlotte Brontë", year: "1847", kind: "fiction", color: "#5a4632" },
  { title: "Great Expectations", author: "Charles Dickens", year: "1861", kind: "fiction", color: "#2f4f6b" },
  { title: "The Scarlet Letter", author: "Nathaniel Hawthorne", year: "1850", kind: "fiction", color: "#8a2232" },
  { title: "The Strange Case of Dr Jekyll and Mr Hyde", author: "Robert Louis Stevenson", year: "1886", kind: "fiction", color: "#262a33" },
  { title: "Alice's Adventures in Wonderland", author: "Lewis Carroll", year: "1865", kind: "fiction", color: "#3b6b8a" },
  { title: "The Awakening", author: "Kate Chopin", year: "1899", kind: "fiction", color: "#3f7a73" },
  { title: "The Three Musketeers", author: "Alexandre Dumas", year: "1844", kind: "fiction", color: "#6b4a2a" },
  { title: "Narrative of the Life of Frederick Douglass", author: "Frederick Douglass", year: "1845", kind: "nonfiction", color: "#4a3b2f" },
  { title: "Walden", author: "Henry David Thoreau", year: "1854", kind: "nonfiction", color: "#3e6b45" },
  { title: "The Federalist Papers", author: "Hamilton, Madison and Jay", year: "1788", kind: "nonfiction", color: "#2b3a55" },
  { title: "A Vindication of the Rights of Woman", author: "Mary Wollstonecraft", year: "1792", kind: "nonfiction", color: "#6b3a5a" },
  { title: "On the Origin of Species", author: "Charles Darwin", year: "1859", kind: "nonfiction", color: "#55602f" },
  { title: "The Souls of Black Folk", author: "W. E. B. Du Bois", year: "1903", kind: "nonfiction", color: "#3a3a4a" },
];

export function gutenbergUrl(b: Book): string {
  return `https://www.gutenberg.org/ebooks/search/?query=${encodeURIComponent(`${b.title} ${b.author.split(",")[0]}`)}`;
}

/* ------------------------------------------------------------------ */
/* Vocabulary sets                                                     */
/* ------------------------------------------------------------------ */

export interface VocabSet { id: number; label: string; words: VocabWord[] }

/** Splits the word list alphabetically into printable sets of about 12 words. */
export const VOCAB_SETS: VocabSet[] = (() => {
  const sorted = [...VOCAB].sort((a, b) => a.word.localeCompare(b.word));
  const size = Math.ceil(sorted.length / Math.ceil(sorted.length / 12));
  const sets: VocabSet[] = [];
  for (let i = 0; i < sorted.length; i += size) {
    const words = sorted.slice(i, i + size);
    const first = words[0].word.slice(0, 2), last = words[words.length - 1].word.slice(0, 2);
    sets.push({ id: sets.length + 1, label: `${first}–${last}`, words });
  }
  return sets;
})();
