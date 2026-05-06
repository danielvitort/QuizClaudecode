'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import type { Level, QuizSession } from '@/types/quiz';
import { getQuestions } from '@/lib/quiz';
import { saveSession } from '@/lib/storage';

const VALID_LEVELS: Level[] = ['iniciante', 'intermediario', 'avancado'];

export function useQuiz() {
  const { level } = useParams<{ level: string }>();
  const router = useRouter();
  const [session, setSession] = useState<QuizSession | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [lastAnswer, setLastAnswer] = useState<boolean | null>(null);

  useEffect(() => {
    if (!VALID_LEVELS.includes(level as Level)) {
      router.replace('/');
      return;
    }
    const questions = getQuestions(level as Level);
    setSession({
      level: level as Level,
      questions,
      currentIndex: 0,
      answers: Array(questions.length).fill(null),
      score: 0,
      finished: false,
    });
  }, [level, router]);

  function handleAnswer(answer: boolean) {
    if (!session) return;
    const correct = session.questions[session.currentIndex].answer;
    const isCorrect = answer === correct;
    setLastAnswer(answer);
    setShowFeedback(true);
    setSession((prev) => {
      if (!prev) return prev;
      const newAnswers = [...prev.answers];
      newAnswers[prev.currentIndex] = answer;
      return { ...prev, answers: newAnswers, score: isCorrect ? prev.score + 1 : prev.score };
    });
  }

  function handleNext() {
    if (!session) return;
    if (session.currentIndex + 1 >= session.questions.length) {
      setSession((prev) => {
        if (!prev) return prev;
        const finalSession = { ...prev, finished: true };
        saveSession(finalSession);
        return finalSession;
      });
      router.push('/resultado');
      return;
    }
    setShowFeedback(false);
    setLastAnswer(null);
    setSession((prev) => prev ? { ...prev, currentIndex: prev.currentIndex + 1 } : prev);
  }

  return { session, showFeedback, lastAnswer, handleAnswer, handleNext };
}
