import { useState, useEffect } from 'react';
import Header from './components/Header';
import IdeaInput from './components/IdeaInput';
import ProgressBar from './components/ProgressBar';
import PreviewSection from './components/PreviewSection';
import { JobStatus } from './types';

const API_BASE_URL = 'http://localhost:3001';

function App() {
  const [idea, setIdea] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [jobStatus, setJobStatus] = useState<JobStatus | null>(null);
  const [currentJobId, setCurrentJobId] = useState<string | null>(null);

  useEffect(() => {
    if (!currentJobId) return;

    const interval = setInterval(async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/api/cartoon/status/${currentJobId}`);
        const status: JobStatus = await response.json();

        setJobStatus(status);

        if (status.status === 'completed' || status.status === 'failed') {
          setIsGenerating(false);
          clearInterval(interval);
        }
      } catch (error) {
        console.error('Error polling status:', error);
      }
    }, 2000);

    return () => clearInterval(interval);
  }, [currentJobId]);

  const handleGenerate = async () => {
    if (!idea.trim()) return;

    setIsGenerating(true);
    setJobStatus(null);

    try {
      const response = await fetch(`${API_BASE_URL}/api/cartoon/generate`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ idea }),
      });

      const data = await response.json();
      setCurrentJobId(data.jobId);
    } catch (error) {
      console.error('Error starting generation:', error);
      alert('Failed to start generation. Please ensure the backend is running and your OpenAI API key is configured.');
      setIsGenerating(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      <Header />

      <main className="container mx-auto px-6 py-8">
        <div className="max-w-6xl mx-auto space-y-8">
          <IdeaInput
            idea={idea}
            setIdea={setIdea}
            onGenerate={handleGenerate}
            isGenerating={isGenerating}
          />

          <ProgressBar
            progress={jobStatus?.progress || 0}
            currentStep={jobStatus?.currentStep || 'Waiting...'}
            isVisible={isGenerating}
          />

          {jobStatus?.status === 'failed' && (
            <div className="bg-red-100 border-4 border-red-300 rounded-2xl p-6">
              <h3 className="text-xl font-bold text-red-800 mb-2">Generation Failed</h3>
              <p className="text-red-700">{jobStatus.error}</p>
              <p className="text-red-600 mt-2 text-sm">
                Please ensure your OpenAI API key is configured in backend/.env
              </p>
            </div>
          )}

          <PreviewSection result={jobStatus?.result || null} />

          {!isGenerating && !jobStatus && (
            <div className="text-center py-12">
              <div className="text-8xl mb-4">🐘</div>
              <h3 className="text-3xl font-bold text-gray-700 mb-2">
                Meet Vinu the Elephant!
              </h3>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                Enter your creative idea above and watch as Vinu comes to life in a magical cartoon video
                perfect for YouTube Shorts!
              </p>
            </div>
          )}
        </div>
      </main>

      <footer className="bg-white border-t-4 border-blue-200 mt-16 py-6">
        <div className="container mx-auto px-6 text-center text-gray-600">
          <p className="text-lg">
            Created with 💙 by Vinu AI Cartoon Generator
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
