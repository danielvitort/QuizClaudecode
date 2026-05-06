'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { getClassification } from '@/lib/quiz';
import { clearSession } from '@/lib/storage';
import { useSubmitScore } from '@/hooks/useSubmitScore';
import type { Level } from '@/types/quiz';

interface ScoreCardProps {
  score: number;
  total: number;
  level: Level;
}

const levelLabels: Record<Level, string> = {
  iniciante: 'Iniciante',
  intermediario: 'Intermediário',
  avancado: 'Avançado',
};

export default function ScoreCard({ score, total, level }: ScoreCardProps) {
  const router = useRouter();
  const [nickname, setNickname] = useState('');
  const { sending, sent, error, submit } = useSubmitScore();

  const pct = total > 0 ? Math.round((score / total) * 100) : 0;
  const classification = getClassification(score);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    await submit(nickname, score, level);
  }

  function handleRestart() {
    clearSession();
    router.push('/');
  }

  return (
    <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 md:p-8 space-y-6">
      <div className="text-center">
        <p className="text-gray-400 text-sm mb-1">Nível {levelLabels[level]}</p>
        <p className="text-6xl font-bold text-amber-400 mb-1">
          {score}<span className="text-3xl text-gray-500">/{total}</span>
        </p>
        <p className="text-gray-400 text-lg">{pct}% de aproveitamento</p>
        <p className="text-xl font-semibold text-white mt-3">{classification}</p>
      </div>

      <hr className="border-gray-800" />

      {!sent ? (
        <form onSubmit={handleSubmit} className="space-y-3">
          <p className="text-sm text-gray-400">Enviar score ao leaderboard (opcional):</p>
          <div className="flex gap-2">
            <input
              type="text"
              value={nickname}
              onChange={(e) => setNickname(e.target.value)}
              placeholder="Seu apelido"
              maxLength={30}
              aria-label="Apelido para o leaderboard"
              className="flex-1 bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-gray-100 placeholder-gray-500 focus:outline-none focus:border-amber-500"
            />
            <button
              type="submit"
              disabled={sending || !nickname.trim()}
              className="px-4 py-2 bg-amber-500 hover:bg-amber-400 disabled:opacity-50 text-black font-bold rounded-lg transition-colors cursor-pointer"
            >
              {sending ? '...' : 'Enviar'}
            </button>
          </div>
          {error && <p role="alert" className="text-red-400 text-sm">{error}</p>}
        </form>
      ) : (
        <p role="status" className="text-green-400 text-sm text-center">
          ✓ Score enviado ao leaderboard!
        </p>
      )}

      <div className="flex gap-3">
        <button
          onClick={handleRestart}
          className="flex-1 py-3 rounded-lg bg-gray-800 hover:bg-gray-700 border border-gray-700 text-gray-200 font-semibold transition-colors cursor-pointer"
        >
          Escolher outro nível
        </button>
        <button
          onClick={() => router.push('/leaderboard')}
          className="flex-1 py-3 rounded-lg bg-amber-500 hover:bg-amber-400 text-black font-bold transition-colors cursor-pointer"
        >
          Ver leaderboard
        </button>
      </div>
    </div>
  );
}
