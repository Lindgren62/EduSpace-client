export type Topic = {
  slug: string;
  title: string;
  description?: string;
};

export type Category = {
  id: string;
  topicSlug: string;
  slug: string;
  orderIndex: number;
  title: string;
  estimatedMinutes?: number;
  isPublished?: boolean;
};

export type Lesson = {
  id: string;
  categoryId: string;
  title: string;
  summary?: string;
};

// EduSpace LMS – mockdata tills vi kopplar mot API/DB.

export const topics: Topic[] = [
  {
    slug: "bas-pu",
    title: "BAS-P/U",
    description: "Grundläggande roller och ansvar i bygg- och anläggningsprojekt."
  },
  {
    slug: "arbetsmiljo-grund",
    title: "Arbetsmiljö grund",
    description: "Introduktion till arbetsmiljöarbete, risker och rutiner."
  },
  {
    slug: "projektstyrning",
    title: "Projektstyrning",
    description: "Planering, uppföljning och leverans i projekt."
  }
];

export const categories: Category[] = [
  {
    id: "c1",
    topicSlug: "bas-pu",
    slug: "introduktion",
    orderIndex: 1,
    title: "Introduktion",
    estimatedMinutes: 15,
    isPublished: true
  },
  {
    id: "c2",
    topicSlug: "bas-pu",
    slug: "ansvar-roller",
    orderIndex: 2,
    title: "Ansvar och roller",
    estimatedMinutes: 25,
    isPublished: true
  },
  {
    id: "c3",
    topicSlug: "arbetsmiljo-grund",
    slug: "risker-och-forebyggande",
    orderIndex: 1,
    title: "Risker och förebyggande",
    estimatedMinutes: 20,
    isPublished: true
  },
  {
    id: "c4",
    topicSlug: "projektstyrning",
    slug: "planering",
    orderIndex: 1,
    title: "Planering",
    estimatedMinutes: 30,
    isPublished: true
  }
];

export const lessons: Lesson[] = [
  {
    id: "l1",
    categoryId: "c1",
    title: "Varför BAS-P/U?",
    summary:
      "En kort introduktion till syftet med BAS-P/U-rollen i projektet."
  },
  {
    id: "l2",
    categoryId: "c1",
    title: "Roller runt BAS-P/U",
    summary:
      "Översikt över vilka andra roller som påverkar arbetsmiljöansvaret."
  },
  {
    id: "l3",
    categoryId: "c2",
    title: "Juridiskt ansvar",
    summary:
      "Genomgång av vilket ansvar BAS-P och BAS-U har enligt lagstiftningen."
  },
  {
    id: "l4",
    categoryId: "c2",
    title: "Praktiska exempel",
    summary:
      "Case-baserade exempel på hur ansvarsfördelning kan se ut i vardagen."
  },
  {
    id: "l5",
    categoryId: "c3",
    title: "Vanliga risker",
    summary:
      "Identifiera typiska arbetsmiljörisker på arbetsplatsen och i fält."
  },
  {
    id: "l6",
    categoryId: "c3",
    title: "Riskbedömning steg för steg",
    summary:
      "En enkel modell för att göra strukturerade riskbedömningar i vardagen."
  },
  {
    id: "l7",
    categoryId: "c4",
    title: "Mål och scope",
    summary:
      "Definiera målbild, avgränsningar och leverabler för projektet."
  },
  {
    id: "l8",
    categoryId: "c4",
    title: "Tidsplan och milstolpar",
    summary:
      "Hur du bryter ner ett projekt i tydliga milstolpar och aktiviteter."
  }
];

export function getFirstTopic(): Topic | undefined {
  return topics[0];
}

export function getTopicBySlug(slug: string): Topic | undefined {
  return topics.find((t) => t.slug === slug);
}

export function getCategoriesByTopicSlug(topicSlug: string): Category[] {
  return categories
    .filter((c) => c.topicSlug === topicSlug)
    .sort((a, b) => a.orderIndex - b.orderIndex);
}

export function getLessonsByCategoryId(categoryId: string): Lesson[] {
  return lessons.filter((l) => l.categoryId === categoryId);
}


