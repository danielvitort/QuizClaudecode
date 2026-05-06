import { createClient } from '@supabase/supabase-js';
import type { Level, LeaderboardEntry } from '@/types/quiz';

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

if (!url || !key) {
  throw new Error('NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY must be set in .env.local');
}

export const supabase = createClient(url, key);

export async function fetchLeaderboard(): Promise<Record<Level, LeaderboardEntry[]>> {
  const levels: Level[] = ['iniciante', 'intermediario', 'avancado'];
  const result: Record<Level, LeaderboardEntry[]> = {
    iniciante: [],
    intermediario: [],
    avancado: [],
  };

  await Promise.all(
    levels.map(async (level) => {
      const { data, error } = await supabase
        .from('leaderboard')
        .select('*')
        .eq('level', level)
        .order('score', { ascending: false })
        .order('created_at', { ascending: true })
        .limit(10);
      if (error) throw new Error(`Leaderboard fetch failed [${level}]: ${error.message}`);
      if (data) result[level] = data as LeaderboardEntry[];
    })
  );

  return result;
}

export async function submitScore(
  nickname: string,
  score: number,
  level: Level
): Promise<void> {
  const { error } = await supabase
    .from('leaderboard')
    .insert({ nickname, score, level });
  if (error) throw new Error(error.message);
}
