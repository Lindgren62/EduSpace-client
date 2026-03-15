import {
  createContext,
  useContext,
  useMemo,
  useState,
  type ReactNode
} from "react";

type LessonProgressContextValue = {
  isLessonCompleted: (lessonId: string) => boolean;
  markLessonCompleted: (lessonId: string) => void;
};

const LessonProgressContext = createContext<LessonProgressContextValue | null>(
  null
);

type ProviderProps = {
  children: ReactNode;
};

export function LessonProgressProvider({ children }: ProviderProps) {
  const [completedLessons, setCompletedLessons] = useState<Record<string, boolean>>(
    {}
  );

  const value = useMemo<LessonProgressContextValue>(
    () => ({
      isLessonCompleted: (lessonId: string) => !!completedLessons[lessonId],
      markLessonCompleted: (lessonId: string) => {
        setCompletedLessons((prev) => ({
          ...prev,
          [lessonId]: true
        }));
      }
    }),
    [completedLessons]
  );

  return (
    <LessonProgressContext.Provider value={value}>
      {children}
    </LessonProgressContext.Provider>
  );
}

export function useLessonProgress(): LessonProgressContextValue {
  const ctx = useContext(LessonProgressContext);
  if (!ctx) {
    throw new Error(
      "useLessonProgress måste användas inom en LessonProgressProvider"
    );
  }
  return ctx;
}

