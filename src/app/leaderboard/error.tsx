'use client';

import Link from 'next/link';

export default function LeaderboardError({ reset }: { reset: () => void }) {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-4 py-12">
      <div className="w-full max-w-xl text-center space-y-4">
        <p className="text-red-400 text-lg font-semibold">
          Não foi possível carregar o leaderboard.
        </p>
        <p className="text-gray-500 text-sm">Verifique sua conexão e tente novamente.</p>
        <div className="flex gap-4 justify-center">
          <button
            onClick={reset}
            className="px-5 py-2 bg-amber-500 hover:bg-amber-400 text-black font-bold rounded-lg transition-colors cursor-pointer"
          >
            Tentar novamente
          </button>
          <Link
            href="/"
            className="px-5 py-2 bg-gray-800 hover:bg-gray-700 text-gray-200 font-semibold rounded-lg transition-colors"
          >
            Voltar ao início
          </Link>
        </div>
      </div>
    </main>
  );
}
