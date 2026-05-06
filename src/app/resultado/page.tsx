'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import type { QuizSession } from '@/types/quiz';
import { loadSession } from '@/lib/storage';
import { calculateScore } from '@/lib/quiz';
import ScoreCard from '@/components/ScoreCard';

export default function ResultadoPage() {
  const router = useRouter();
  const [session, setSession] = useState<QuizSession | null>(null);

  useEffect(() => {
    const saved = loadSession();
    if (!saved || !saved.finished) {
      router.replace('/');
      return;
    }
    const verifiedScore = calculateScore(saved.answers, saved.questions);
    setSession({ ...saved, score: verifiedScore });
  }, [router]);

  if (!session) return null;

  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        <h1 className="text-2xl font-bold text-center text-white mb-6">Resultado</h1>
        <ScoreCard
          score={session.score}
          total={session.questions.length}
          level={session.level}
        />
      </div>
    </main>
  );
}
