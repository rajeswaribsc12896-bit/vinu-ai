import { Wand2 } from 'lucide-react';

interface IdeaInputProps {
  idea: string;
  setIdea: (idea: string) => void;
  onGenerate: () => void;
  isGenerating: boolean;
}

export default function IdeaInput({ idea, setIdea, onGenerate, isGenerating }: IdeaInputProps) {
  return (
    <div className="bg-white rounded-2xl shadow-xl p-8 border-4 border-blue-200">
      <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-2">
        <span className="text-3xl">💡</span>
        Enter Your Cartoon Idea
      </h2>

      <div className="space-y-4">
        <textarea
          value={idea}
          onChange={(e) => setIdea(e.target.value)}
          placeholder="E.g., Vinu the elephant learns to share toys with friends at the playground..."
          className="w-full h-32 px-4 py-3 text-lg border-2 border-blue-300 rounded-xl focus:outline-none focus:ring-4 focus:ring-blue-400 focus:border-blue-500 resize-none"
          disabled={isGenerating}
        />

        <button
          onClick={onGenerate}
          disabled={isGenerating || !idea.trim()}
          className="w-full bg-gradient-to-r from-pink-500 to-orange-500 hover:from-pink-600 hover:to-orange-600 text-white text-xl font-bold py-4 px-8 rounded-xl shadow-lg transform transition hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center gap-3"
        >
          <Wand2 className="w-6 h-6" />
          {isGenerating ? 'Generating Magic...' : 'Generate Cartoon Video'}
        </button>
      </div>
    </div>
  );
}
