import type { QuizSession } from '@/types/quiz';

const KEY = 'quiz_session';

export function saveSession(session: QuizSession): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(KEY, JSON.stringify(session));
}

export function loadSession(): QuizSession | null {
  if (typeof window === 'undefined') return null;
  const raw = localStorage.getItem(KEY);
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw);
    if (
      !parsed?.level ||
      !Array.isArray(parsed?.questions) ||
      !Array.isArray(parsed?.answers) ||
      typeof parsed?.currentIndex !== 'number'
    ) return null;
    return parsed as QuizSession;
  } catch {
    return null;
  }
}

export function clearSession(): void {
  if (typeof window === 'undefined') return;
  localStorage.removeItem(KEY);
}
