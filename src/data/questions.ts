import { chapter1Questions } from './chapter1';
import { chapter2Questions } from './chapter2';
import { chapter3Questions } from './chapter3';
import { Question } from '../types';

// Utility to shuffle an array
export function shuffleArray<T>(array: T[]): T[] {
  const newArray = [...array];
  for (let i = newArray.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
  }
  return newArray;
}

export const getAllQuestions = (): Question[] => {
  const all = [...chapter1Questions, ...chapter2Questions, ...chapter3Questions];
  
  // Shuffle options for each question
  const questionsWithOptionsShuffled = all.map(q => ({
    ...q,
    options: shuffleArray(q.options)
  }));
  
  // Shuffle the questions themselves
  return shuffleArray(questionsWithOptionsShuffled);
};

export const TOTAL_QUESTIONS = 60;
export const TIME_LIMIT = 30 * 60; // 30 minutes in seconds
