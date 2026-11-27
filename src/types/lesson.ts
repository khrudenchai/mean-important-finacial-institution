export interface StudentInfo {
  fullName: string;
  classroom: string;
  studentNumber: string;
}

export type AppView = 'register' | 'flashcards' | 'welcome' | 'lesson' | 'summary';

export type LessonScene = 1 | 2 | 3 | 4;

export interface FlashCardItem {
  id: string;
  category: string;
  frontTitle: string;
  frontHint: string;
  backContent: string;
  example?: string;
}

export interface OrderingBlock {
  id: number;
  text: string;
}

export interface QuizOption {
  id: string;
  text: string;
  isCorrect: boolean;
}

export interface QuizQuestion {
  id: string;
  topicLabel: string;
  scenario?: string;
  question: string;
  options: QuizOption[];
  explanation: string;
}

export interface ShuffledQuizQuestion {
  id: string;
  topicLabel: string;
  scenario?: string;
  question: string;
  options: QuizOption[];
  explanation: string;
}
