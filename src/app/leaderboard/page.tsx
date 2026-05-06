import Link from 'next/link';
import { fetchLeaderboard } from '@/lib/supabase';
import LeaderboardTable from '@/components/LeaderboardTable';

export const dynamic = 'force-dynamic';

export default async function LeaderboardPage() {
  const entries = await fetchLeaderboard();

  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-4 py-12">
      <div className="w-full max-w-xl">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-2xl font-bold text-white">Leaderboard</h1>
          <Link
            href="/"
            className="text-sm text-gray-500 hover:text-amber-400 transition-colors"
          >
            ← Voltar
          </Link>
        </div>

        <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
          <LeaderboardTable entries={entries} />
        </div>
      </div>
    </main>
  );
}
