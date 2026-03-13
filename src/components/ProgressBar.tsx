interface ProgressBarProps {
  progress: number;
  currentStep: string;
  isVisible: boolean;
}

export default function ProgressBar({ progress, currentStep, isVisible }: ProgressBarProps) {
  if (!isVisible) return null;

  return (
    <div className="bg-white rounded-2xl shadow-xl p-8 border-4 border-green-200">
      <h3 className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-2">
        <span className="text-3xl">⚡</span>
        {currentStep}
      </h3>

      <div className="relative w-full h-8 bg-gray-200 rounded-full overflow-hidden">
        <div
          className="absolute top-0 left-0 h-full bg-gradient-to-r from-green-400 via-blue-400 to-purple-500 transition-all duration-500 ease-out flex items-center justify-end pr-4"
          style={{ width: `${progress}%` }}
        >
          <span className="text-white font-bold text-sm">
            {progress}%
          </span>
        </div>
      </div>

      <div className="mt-4 flex items-center gap-2 text-gray-600">
        <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-blue-500"></div>
        <span>Creating your magical cartoon...</span>
      </div>
    </div>
  );
}
