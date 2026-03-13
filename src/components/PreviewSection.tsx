import { Download, Image as ImageIcon, Film, Music, Youtube } from 'lucide-react';
import { GenerationResult } from '../types';

interface PreviewSectionProps {
  result: GenerationResult | null;
}

export default function PreviewSection({ result }: PreviewSectionProps) {
  if (!result) return null;

  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = `http://localhost:3001${result.videoPath.url}`;
    link.download = result.videoPath.filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl shadow-xl p-8 border-4 border-yellow-200">
        <h3 className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-2">
          <ImageIcon className="w-7 h-7 text-blue-500" />
          Generated Scenes
        </h3>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {result.images.map((image) => (
            <div key={image.filename} className="relative group">
              <img
                src={`http://localhost:3001${image.url}`}
                alt={`Scene ${image.sceneNumber}`}
                className="w-full h-48 object-cover rounded-xl border-2 border-gray-200 shadow-md"
              />
              <div className="absolute bottom-2 right-2 bg-blue-500 text-white px-3 py-1 rounded-full text-sm font-bold">
                Scene {image.sceneNumber}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-xl p-8 border-4 border-purple-200">
        <h3 className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-2">
          <Film className="w-7 h-7 text-purple-500" />
          Final Video
        </h3>

        <div className="max-w-md mx-auto">
          <video
            controls
            className="w-full rounded-xl shadow-lg border-4 border-gray-200"
            poster={`http://localhost:3001${result.images[0]?.url}`}
          >
            <source src={`http://localhost:3001${result.videoPath.url}`} type="video/mp4" />
            Your browser does not support the video tag.
          </video>

          <button
            onClick={handleDownload}
            className="w-full mt-4 bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white text-lg font-bold py-3 px-6 rounded-xl shadow-lg transform transition hover:scale-105 flex items-center justify-center gap-2"
          >
            <Download className="w-5 h-5" />
            Download Video
          </button>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-xl p-8 border-4 border-pink-200">
        <h3 className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-2">
          <Youtube className="w-7 h-7 text-red-500" />
          YouTube Shorts Metadata
        </h3>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Title</label>
            <input
              type="text"
              value={result.metadata.title}
              readOnly
              className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg bg-gray-50"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Description</label>
            <textarea
              value={result.metadata.description}
              readOnly
              className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg bg-gray-50 h-24 resize-none"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Hashtags</label>
            <div className="flex flex-wrap gap-2">
              {result.metadata.hashtags.map((tag, index) => (
                <span
                  key={index}
                  className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
