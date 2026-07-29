export interface Question {
  id: string;
  chapter: string;
  mission: string;
  text: string;
  options: string[];
  correctAnswer: string;
}

export interface UserStats {
  xp: number;
  coins: number;
  correctAnswers: number;
  wrongAnswers: number;
  skipped: number;
  streak: number;
  badges: string[];
}

export interface UserDetails {
  name: string;
  rollNumber: string;
  className: string;
  schoolName: string;
}

export interface LeaderboardEntry {
  name: string;
  rollNumber: string;
  score: number;
  timeTaken: number; // in seconds
  accuracy: number;
  date: string;
}

export type ScreenState = 'loading' | 'welcome' | 'instructions' | 'quiz' | 'result';
