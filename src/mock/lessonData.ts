import type { Lesson } from "./mockData";

export type LessonQuizOption = {
  id: string;
  text: string;
  isCorrect: boolean;
};

export type LessonQuizQuestion = {
  id: string;
  lessonId: string;
  question: string;
  options: LessonQuizOption[];
  correctOptionId: string;
  explanation?: string;
};

export type LessonDetail = {
  id: string;
  title: string;
  body: string;
};

// EduSpace LMS – mockad lektions- och quizdata.

export const lessonDetails: LessonDetail[] = [
  {
    id: "l1",
    title: "Varför BAS-P/U?",
    body:
      "Den här lektionen ger en översikt över varför BAS-P och BAS-U-rollerna " +
      "finns, och hur de bidrar till en säkrare arbetsmiljö i bygg- och " +
      "anläggningsprojekt."
  },
  {
    id: "l5",
    title: "Vanliga risker",
    body:
      "Här går vi igenom typiska risker som ofta dyker upp i arbetsmiljöarbetet " +
      "och hur du kan identifiera dem i vardagen."
  }
];

export const lessonQuizQuestions: LessonQuizQuestion[] = [
  {
    id: "q1",
    lessonId: "l1",
    question: "Vad är huvudsyftet med BAS-P/BAS-U?",
    options: [
      {
        id: "o1",
        text: "Att sänka projektbudgeten",
        isCorrect: false
      },
      {
        id: "o2",
        text: "Att samordna arbetsmiljöarbetet i projektet",
        isCorrect: true
      },
      {
        id: "o3",
        text: "Att planera semester för alla inblandade",
        isCorrect: false
      },
      {
        id: "o4",
        text: "Att skriva protokoll vid byggmöten",
        isCorrect: false
      }
    ],
    correctOptionId: "o2",
    explanation:
      "BAS-P och BAS-U har som huvuduppgift att samordna arbetsmiljöarbetet " +
      "så att risker förebyggs genom hela projektet."
  },
  {
    id: "q2",
    lessonId: "l1",
    question:
      "När i projektet är det viktigast att tänka på arbetsmiljörisker?",
    options: [
      {
        id: "o1",
        text: "Endast vid byggstart",
        isCorrect: false
      },
      {
        id: "o2",
        text: "Löpande, från planering till färdigställande",
        isCorrect: true
      },
      {
        id: "o3",
        text: "Endast när något redan har hänt",
        isCorrect: false
      },
      {
        id: "o4",
        text: "Bara när en extern konsult är på plats",
        isCorrect: false
      }
    ],
    correctOptionId: "o2",
    explanation:
      "Arbetsmiljörisker behöver hanteras som en röd tråd genom hela projektet – " +
      "från planering och projektering till utförande och överlämning."
  }
];

export function getLessonDetail(lessonId: Lesson["id"]): LessonDetail | null {
  return lessonDetails.find((l) => l.id === lessonId) ?? null;
}

export function getLessonQuiz(lessonId: Lesson["id"]): LessonQuizQuestion[] {
  return lessonQuizQuestions.filter((q) => q.lessonId === lessonId);
}

