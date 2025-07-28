export type GamePhase = "setup" | "playing" | "finished";

export type QuestionType = "multiple-choice" | "true-false" | "image-identification";

export type Category = "ancient" | "medieval" | "modern" | "geography" | "traditions";

export interface Player {
  id: number;
  name: string;
  score: number;
  correctAnswers: number;
  totalAnswers: number;
}

export interface Question {
  id: string;
  category: Category;
  type: QuestionType;
  difficulty: number; // 1-5
  question: string;
  options?: string[]; // For multiple choice
  correctAnswer: string;
  explanation?: string;
  image?: string; // Optional image URL
  points: number;
}

export interface GameSettings {
  maxScore: number;
  timePerQuestion: number;
  difficultyProgression: boolean;
}
