import type { Question } from "./types";

export const questions: Question[] = [
  {
    id: 1,
    question: "What does React use to build UI?",
    options: [
      { id: 1, text: "Templates" },
      { id: 2, text: "Components" },
      { id: 3, text: "Controllers" },
      { id: 4, text: "Modules" },
    ],
    correctOptionId: 2,
  },
  {
    id: 2,
    question: "Which language adds static typing to JavaScript?",
    options: [
      { id: 1, text: "Python" },
      { id: 2, text: "Java" },
      { id: 3, text: "TypeScript" },
      { id: 4, text: "C#" },
    ],
    correctOptionId: 3,
  },

  // ✅ NEW QUESTIONS BELOW

  {
    id: 3,
    question:
      "Which hook is used to manage state in a React function component?",
    options: [
      { id: 1, text: "useEffect" },
      { id: 2, text: "useState" },
      { id: 3, text: "useContext" },
      { id: 4, text: "useRef" },
    ],
    correctOptionId: 2,
  },
  {
    id: 4,
    question: "What command starts a Vite development server?",
    options: [
      { id: 1, text: "npm start" },
      { id: 2, text: "npm run build" },
      { id: 3, text: "npm run dev" },
      { id: 4, text: "vite start" },
    ],
    correctOptionId: 3,
  },
  {
    id: 5,
    question: "Which Tailwind class applies flexbox?",
    options: [
      { id: 1, text: "grid" },
      { id: 2, text: "block" },
      { id: 3, text: "inline" },
      { id: 4, text: "flex" },
    ],
    correctOptionId: 4,
  },
];
