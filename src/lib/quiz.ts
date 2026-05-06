import type { Level, Question } from '@/types/quiz';
import questions from '@/data/questions.json';

export function getQuestions(level: Level): Question[] {
  const pool = (questions as Question[]).filter((q) => q.level === level);
  const shuffled = [...pool];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled.slice(0, 10);
}

export function calculateScore(
  answers: (boolean | null)[],
  sessionQuestions: Question[]
): number {
  return answers.reduce<number>((acc, answer, i) => {
    return answer === sessionQuestions[i]?.answer ? acc + 1 : acc;
  }, 0);
}

export function getClassification(score: number): string {
  if (score <= 4) return 'Continue estudando!';
  if (score <= 7) return 'Bom progresso!';
  return 'Especialista Claude Code!';
}
