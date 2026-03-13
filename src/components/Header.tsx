import { Sparkles } from 'lucide-react';

export default function Header() {
  return (
    <header className="bg-gradient-to-r from-blue-400 via-cyan-400 to-teal-400 shadow-lg">
      <div className="container mx-auto px-6 py-6">
        <div className="flex items-center justify-center gap-3">
          <div className="text-5xl">🐘</div>
          <div>
            <h1 className="text-4xl font-bold text-white flex items-center gap-2">
              Vinu AI Cartoon Generator
              <Sparkles className="w-8 h-8 text-yellow-300" />
            </h1>
            <p className="text-blue-50 text-lg mt-1">
              Create magical cartoon videos for YouTube Shorts
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}
