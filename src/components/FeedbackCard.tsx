'use client';

import { useEffect, useRef } from 'react';

interface FeedbackCardProps {
  isCorrect: boolean;
  correctAnswer: boolean;
  explanation: string;
  onNext: () => void;
  isLast: boolean;
}

export default function FeedbackCard({
  isCorrect,
  correctAnswer,
  explanation,
  onNext,
  isLast,
}: FeedbackCardProps) {
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    buttonRef.current?.focus();
  }, []);

  return (
    <div
      role="region"
      aria-label={isCorrect ? 'Resposta correta' : 'Resposta incorreta'}
      className={`border rounded-xl p-6 md:p-8 ${
        isCorrect
          ? 'bg-green-900/40 border-green-600'
          : 'bg-red-900/40 border-red-600'
      }`}
    >
      <div className="flex items-center gap-3 mb-4">
        <span className="text-2xl" aria-hidden="true">{isCorrect ? '✅' : '❌'}</span>
        <span className={`font-bold text-lg ${isCorrect ? 'text-green-400' : 'text-red-400'}`}>
          {isCorrect ? 'Correto!' : 'Incorreto'}
        </span>
      </div>

      {!isCorrect && (
        <p className="text-sm text-gray-400 mb-2">
          Resposta correta:{' '}
          <span className="text-green-400 font-semibold">
            {correctAnswer ? 'Verdadeiro' : 'Falso'}
          </span>
        </p>
      )}

      <p className="text-gray-300 mb-6 leading-relaxed">{explanation}</p>

      <button
        ref={buttonRef}
        onClick={onNext}
        className="w-full py-3 px-6 rounded-lg bg-amber-500 hover:bg-amber-400 text-black font-bold transition-colors duration-150 cursor-pointer focus:outline-none focus:ring-2 focus:ring-amber-300"
      >
        {isLast ? 'Ver resultado' : 'Próxima pergunta'}
      </button>
    </div>
  );
}
