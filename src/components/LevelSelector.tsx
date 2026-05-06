import Link from 'next/link';
import type { Level } from '@/types/quiz';

const levels: { id: Level; label: string; description: string; topics: string }[] = [
  {
    id: 'iniciante',
    label: 'Iniciante',
    description: 'Para PMs, executivos e não-técnicos',
    topics: 'O que é Claude Code, casos de uso, planos e acesso',
  },
  {
    id: 'intermediario',
    label: 'Intermediário',
    description: 'Para desenvolvedores que usam Claude Code',
    topics: 'CLI, comandos slash, permissões, sessões e contexto',
  },
  {
    id: 'avancado',
    label: 'Avançado',
    description: 'Para engenheiros de integração',
    topics: 'MCP, Agent SDK, API, hooks e subagentes',
  },
];

export default function LevelSelector() {
  return (
    <div className="grid gap-4 md:grid-cols-3">
      {levels.map((level) => (
        <Link
          key={level.id}
          href={`/quiz/${level.id}`}
          className="bg-gray-900 border border-gray-800 hover:border-amber-500 rounded-xl p-6 text-left transition-all duration-150 group"
        >
          <h2 className="text-xl font-bold text-amber-400 group-hover:text-amber-300 mb-1">
            {level.label}
          </h2>
          <p className="text-sm text-gray-400 mb-3">{level.description}</p>
          <p className="text-xs text-gray-500">{level.topics}</p>
        </Link>
      ))}
    </div>
  );
}
