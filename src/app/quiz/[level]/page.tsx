'use client';

import type { Question } from '@/types/quiz';
import { useQuiz } from '@/hooks/useQuiz';
import ProgressBar from '@/components/ProgressBar';
import QuestionCard from '@/components/QuestionCard';
import FeedbackCard from '@/components/FeedbackCard';

export default function QuizPage() {
  const { session, showFeedback, lastAnswer, handleAnswer, handleNext } = useQuiz();

  if (!session) return null;

  const currentQuestion: Question = session.questions[session.currentIndex];
  const isLastQuestion = session.currentIndex === session.questions.length - 1;

  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-4 py-12">
      <div className="w-full max-w-2xl space-y-6">
        <ProgressBar
          current={session.currentIndex + 1}
          total={session.questions.length}
        />

        {!showFeedback ? (
          <QuestionCard
            statement={currentQuestion.statement}
            onAnswer={handleAnswer}
          />
        ) : (
          <FeedbackCard
            isCorrect={lastAnswer === currentQuestion.answer}
            correctAnswer={currentQuestion.answer}
            explanation={currentQuestion.explanation}
            onNext={handleNext}
            isLast={isLastQuestion}
          />
        )}
      </div>
    </main>
  );
}
