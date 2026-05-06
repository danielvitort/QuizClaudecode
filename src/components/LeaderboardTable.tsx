'use client';

import { useRef, useState } from 'react';
import type { LeaderboardEntry, Level } from '@/types/quiz';

interface LeaderboardTableProps {
  entries: Record<Level, LeaderboardEntry[]>;
}

const tabs: { id: Level; label: string }[] = [
  { id: 'iniciante', label: 'Iniciante' },
  { id: 'intermediario', label: 'Intermediário' },
  { id: 'avancado', label: 'Avançado' },
];

export default function LeaderboardTable({ entries }: LeaderboardTableProps) {
  const [activeTab, setActiveTab] = useState<Level>('iniciante');
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const rows = entries[activeTab];

  function handleKeyDown(e: React.KeyboardEvent, idx: number) {
    let next = idx;
    if (e.key === 'ArrowRight') next = (idx + 1) % tabs.length;
    else if (e.key === 'ArrowLeft') next = (idx - 1 + tabs.length) % tabs.length;
    else return;
    e.preventDefault();
    setActiveTab(tabs[next].id);
    tabRefs.current[next]?.focus();
  }

  return (
    <div>
      <div role="tablist" aria-label="Níveis do leaderboard" className="flex border-b border-gray-800 mb-6">
        {tabs.map((tab, idx) => (
          <button
            key={tab.id}
            ref={(el) => { tabRefs.current[idx] = el; }}
            role="tab"
            aria-selected={activeTab === tab.id}
            aria-controls={`tabpanel-${tab.id}`}
            id={`tab-${tab.id}`}
            tabIndex={activeTab === tab.id ? 0 : -1}
            onClick={() => setActiveTab(tab.id)}
            onKeyDown={(e) => handleKeyDown(e, idx)}
            className={`px-4 py-2 text-sm font-medium transition-colors cursor-pointer ${
              activeTab === tab.id
                ? 'text-amber-400 border-b-2 border-amber-400'
                : 'text-gray-500 hover:text-gray-300'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div
        role="tabpanel"
        id={`tabpanel-${activeTab}`}
        aria-labelledby={`tab-${activeTab}`}
      >
        {rows.length === 0 ? (
          <p className="text-gray-500 text-center py-8">Nenhum resultado ainda.</p>
        ) : (
          <table className="w-full">
            <thead>
              <tr className="text-left text-gray-500 text-sm border-b border-gray-800">
                <th className="pb-2 pr-4">#</th>
                <th className="pb-2 pr-4">Apelido</th>
                <th className="pb-2 text-right">Score</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((entry, i) => (
                <tr key={entry.id} className="border-b border-gray-900 hover:bg-gray-900/50">
                  <td className="py-3 pr-4 text-gray-500 text-sm">{i + 1}</td>
                  <td className="py-3 pr-4 text-gray-200 font-medium">{entry.nickname}</td>
                  <td className="py-3 text-right">
                    <span className="text-amber-400 font-bold">{entry.score}</span>
                    <span className="text-gray-500 text-sm">/10</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
