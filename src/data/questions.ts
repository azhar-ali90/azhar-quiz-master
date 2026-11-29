export type QuizTopic = "HTML" | "CSS" | "JavaScript";

export interface QuizQuestion {
  id: number;
  topic: QuizTopic;
  question: string;
  options: readonly [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
}

export const QUESTION_TIME_SECONDS = 30;
export const OPTION_LABELS = ["A", "B", "C", "D"] as const;

export const QUIZ_QUESTIONS: readonly QuizQuestion[] = [
  {
    id: 1,
    topic: "HTML",
    question: "Which HTML5 element is specifically intended to wrap the dominant, unique content of a document?",
    options: ["<section>", "<main>", "<article>", "<content>"],
    correctIndex: 1,
    explanation: "The <main> element identifies the primary content unique to a document and aids screen-reader navigation.",
  },
  {
    id: 2,
    topic: "HTML",
    question: "Which attribute on an <img> tag provides alternative text when the image cannot be displayed?",
    options: ["title", "aria-label", "alt", "caption"],
    correctIndex: 2,
    explanation: "The alt attribute supplies accessible fallback text for assistive technologies and broken images.",
  },
  {
    id: 3,
    topic: "HTML",
    question: "What does the 'defer' attribute do on an external <script> tag in the document <head>?",
    options: [
      "Blocks HTML parsing until the script finishes executing",
      "Downloads in parallel and executes after HTML parsing completes",
      "Runs the script only when the user clicks the page",
      "Loads the script twice to verify integrity",
    ],
    correctIndex: 1,
    explanation: "Scripts with defer download without blocking parsing and execute in order once the DOM is parsed.",
  },
  {
    id: 4,
    topic: "CSS",
    question: "In CSS Flexbox, which property aligns flex items along the cross axis?",
    options: ["justify-content", "flex-direction", "align-items", "align-content"],
    correctIndex: 2,
    explanation: "align-items positions flex items along the cross axis, while justify-content aligns them along the main axis.",
  },
  {
    id: 5,
    topic: "CSS",
    question: "What does 'box-sizing: border-box' change about an element's declared width and height?",
    options: [
      "Excludes padding and border from width and height",
      "Includes padding and border inside the declared width and height",
      "Includes margin inside the declared width and height",
      "Removes the element's border automatically",
    ],
    correctIndex: 1,
    explanation: "border-box keeps total rendered width equal to the specified width by absorbing padding and border inside it.",
  },
  {
    id: 6,
    topic: "CSS",
    question: "Which CSS selector has the highest specificity?",
    options: [".nav-link:hover", "header nav a", "#primary-cta", "a[href^='https']"],
    correctIndex: 2,
    explanation: "An ID selector (#primary-cta) carries higher specificity (1-0-0) than class, attribute, pseudo-class, or element selectors.",
  },
  {
    id: 7,
    topic: "JavaScript",
    question: "What is the result of evaluating `typeof null` in JavaScript?",
    options: ['"null"', '"undefined"', '"object"', '"boolean"'],
    correctIndex: 2,
    explanation: 'Due to a historic JavaScript quirk preserved for compatibility, typeof null returns "object".',
  },
  {
    id: 8,
    topic: "JavaScript",
    question: "Which Array method returns a new array containing only elements that pass a predicate test?",
    options: ["Array.prototype.map()", "Array.prototype.filter()", "Array.prototype.forEach()", "Array.prototype.reduce()"],
    correctIndex: 1,
    explanation: "filter() creates a shallow copy containing every element for which the callback returns a truthy value.",
  },
  {
    id: 9,
    topic: "JavaScript",
    question: "How does `===` differ from `==` in JavaScript?",
    options: [
      "=== performs type coercion before comparing values",
      "=== compares both value and type without coercion",
      "=== only works on numbers and strings",
      "There is no difference between === and ==",
    ],
    correctIndex: 1,
    explanation: "Strict equality (===) checks that both operands have the same type and equal value without implicit conversion.",
  },
  {
    id: 10,
    topic: "JavaScript",
    question: "What does `Promise.all([p1, p2, p3])` do if one of the input promises rejects?",
    options: [
      "Waits for all promises and returns an array with null for the rejected one",
      "Ignores the rejection and resolves with the remaining values",
      "Immediately rejects with the reason of the first promise that rejected",
      "Retries the rejected promise automatically",
    ],
    correctIndex: 2,
    explanation: "Promise.all is fail-fast: it rejects as soon as any input promise rejects.",
  },
] as const;