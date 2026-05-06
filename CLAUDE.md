# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Status

This project is being built from a PRD (`prd.md`). The full specification lives there — refer to it for feature details, acceptance criteria, and scope boundaries.

## Commands

```bash
npm run dev       # Start dev server (localhost:3000)
npm run build     # Production build
npm run lint      # ESLint via Next.js defaults
```

## Environment Variables

Required in `.env.local`:

```
NEXT_PUBLIC_SUPABASE_URL=https://<project>.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=<anon-key>
```

## Architecture

**Stack:** Next.js 14+ App Router, TypeScript, Tailwind CSS, Supabase (PostgreSQL)

**Routing:**
- `/` — home with level selector
- `/quiz/[level]` — active quiz (level: `iniciante` | `intermediario` | `avancado`)
- `/resultado` — final score screen (receives session data via router state or localStorage)
- `/leaderboard` — top 10 per level fetched from Supabase

**Data flow:**
- Questions live in `src/data/questions.json` (50 questions, no API call). `src/lib/quiz.ts` handles random selection (10 per session) and scoring.
- Quiz session state is managed locally (React useState/useReducer). After finishing, the session can be optionally persisted to `localStorage` via `src/lib/storage.ts`.
- Leaderboard reads/writes go through `src/lib/supabase.ts` using the Supabase JS client.

**Key types** (defined in `src/types/quiz.ts`):
- `Level = 'iniciante' | 'intermediario' | 'avancado'`
- `Question` — id, level, statement, answer (boolean), explanation
- `QuizSession` — level, questions[], currentIndex, answers[], score, finished
- `LeaderboardEntry` — id, nickname, score, level, created_at

## Supabase Schema

```sql
create table leaderboard (
  id uuid default gen_random_uuid() primary key,
  nickname text not null,
  score integer not null check (score >= 0 and score <= 10),
  level text not null check (level in ('iniciante', 'intermediario', 'avancado')),
  created_at timestamptz default now()
);

create index idx_leaderboard_level_score on leaderboard(level, score desc, created_at asc);

-- RLS: public read + public insert (no auth)
create policy "leitura publica" on leaderboard for select using (true);
create policy "insercao publica" on leaderboard for insert with check (true);
```

## Design Conventions

- Dark mode, Anthropic-inspired palette: dark background, orange/amber accents
- Mobile-first responsive layout
- Answer feedback: green (correct) / red (wrong) with explanation text and a "Próxima pergunta" button
- Score classification: 0–4 → "Continue estudando!", 5–7 → "Bom progresso!", 8–10 → "Especialista Claude Code!"
