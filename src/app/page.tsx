import Link from 'next/link';
import LevelSelector from '@/components/LevelSelector';

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-4 py-12">
      <div className="w-full max-w-2xl">
        <div className="text-center mb-10">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-3">
            Quiz <span className="text-amber-400">Claude Code</span>
          </h1>
          <p className="text-gray-400 text-lg">
            Teste seus conhecimentos sobre o Claude Code com 10 perguntas de verdadeiro ou falso.
          </p>
        </div>

        <LevelSelector />

        <div className="text-center mt-8">
          <Link
            href="/leaderboard"
            className="text-sm text-gray-500 hover:text-amber-400 transition-colors"
          >
            Ver leaderboard →
          </Link>
        </div>
      </div>
    </main>
  );
}
