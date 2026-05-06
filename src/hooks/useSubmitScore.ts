'use client';

import { useState } from 'react';
import { submitScore } from '@/lib/supabase';
import type { Level } from '@/types/quiz';

export function useSubmitScore() {
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');

  async function submit(nickname: string, score: number, level: Level) {
    const trimmed = nickname.trim();
    if (!trimmed || trimmed.length > 30) return;
    setSending(true);
    setError('');
    try {
      await submitScore(trimmed, score, level);
      setSent(true);
    } catch {
      setError('Erro ao enviar. Tente novamente.');
    } finally {
      setSending(false);
    }
  }

  return { sending, sent, error, submit };
}
