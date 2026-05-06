interface QuestionCardProps {
  statement: string;
  onAnswer: (answer: boolean) => void;
}

export default function QuestionCard({ statement, onAnswer }: QuestionCardProps) {
  return (
    <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 md:p-8">
      <p className="text-lg md:text-xl text-gray-100 leading-relaxed mb-8">
        {statement}
      </p>
      <div role="group" aria-label="Sua resposta" className="flex gap-4">
        <button
          onClick={() => onAnswer(true)}
          aria-label="Verdadeiro"
          className="flex-1 py-3 px-6 rounded-lg bg-gray-800 hover:bg-green-900 hover:border-green-500 border border-gray-700 text-gray-200 font-semibold transition-all duration-150 cursor-pointer focus:outline-none focus:ring-2 focus:ring-green-500"
        >
          ✓ Verdadeiro
        </button>
        <button
          onClick={() => onAnswer(false)}
          aria-label="Falso"
          className="flex-1 py-3 px-6 rounded-lg bg-gray-800 hover:bg-red-900 hover:border-red-500 border border-gray-700 text-gray-200 font-semibold transition-all duration-150 cursor-pointer focus:outline-none focus:ring-2 focus:ring-red-500"
        >
          ✗ Falso
        </button>
      </div>
    </div>
  );
}
