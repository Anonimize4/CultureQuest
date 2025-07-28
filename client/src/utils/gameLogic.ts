import { Question } from "@/types/game";
import questionsData from "@/data/questions.json";

export const getRandomQuestion = (difficulty: number): Question => {
  const questions = questionsData.questions as Question[];
  
  // Filter questions by difficulty
  const filteredQuestions = questions.filter(q => q.difficulty === difficulty);
  
  // If no questions at exact difficulty, get closest
  if (filteredQuestions.length === 0) {
    const allQuestions = questions.filter(q => Math.abs(q.difficulty - difficulty) <= 1);
    if (allQuestions.length === 0) {
      return questions[Math.floor(Math.random() * questions.length)];
    }
    return allQuestions[Math.floor(Math.random() * allQuestions.length)];
  }
  
  return filteredQuestions[Math.floor(Math.random() * filteredQuestions.length)];
};

export const calculateScore = (difficulty: number): number => {
  // Base points multiplied by difficulty
  const basePoints = 10;
  return basePoints * difficulty;
};

export const shuffleArray = <T>(array: T[]): T[] => {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
};

export const formatTime = (seconds: number): string => {
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;
  return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
};
