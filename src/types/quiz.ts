export type Level = 'iniciante' | 'intermediario' | 'avancado';

export interface Question {
  id: number;
  level: Level;
  statement: string;
  answer: boolean;
  explanation: string;
}

export interface QuizSession {
  level: Level;
  questions: Question[];
  currentIndex: number;
  answers: (boolean | null)[];
  score: number;
  finished: boolean;
}

export interface LeaderboardEntry {
  id: string;
  nickname: string;
  score: number;
  level: Level;
  created_at: string;
}
