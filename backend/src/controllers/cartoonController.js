import { generateScript } from '../services/scriptService.js';
import { generateImages } from '../services/imageService.js';
import { generateVoiceNarration } from '../services/voiceService.js';
import { generateAnimations } from '../services/animationService.js';
import { renderVideo } from '../services/videoService.js';
import { generateYouTubeMetadata } from '../services/metadataService.js';

const jobs = new Map();

export async function generateCartoon(req, res) {
  const { idea } = req.body;

  if (!idea) {
    return res.status(400).json({ error: 'Cartoon idea is required' });
  }

  const jobId = `job_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;

  jobs.set(jobId, {
    status: 'started',
    progress: 0,
    currentStep: 'Initializing',
    idea,
    result: null,
    error: null,
  });

  res.json({ jobId, message: 'Cartoon generation started' });

  processCartoonGeneration(jobId, idea).catch((error) => {
    console.error('Error in cartoon generation:', error);
    const job = jobs.get(jobId);
    if (job) {
      job.status = 'failed';
      job.error = error.message;
    }
  });
}

async function processCartoonGeneration(jobId, idea) {
  const updateProgress = (step, progress) => {
    const job = jobs.get(jobId);
    if (job) {
      job.currentStep = step;
      job.progress = progress;
    }
  };

  try {
    updateProgress('Generating script', 10);
    const script = await generateScript(idea);

    updateProgress('Generating cartoon images', 25);
    const images = await generateImages(script.scenes);

    updateProgress('Creating voice narration', 50);
    const audioPath = await generateVoiceNarration(script.fullScript);

    updateProgress('Animating scenes', 65);
    const animations = await generateAnimations(images);

    updateProgress('Rendering final video', 85);
    const videoPath = await renderVideo(animations, audioPath);

    updateProgress('Generating YouTube metadata', 95);
    const metadata = await generateYouTubeMetadata(idea, script.fullScript);

    const job = jobs.get(jobId);
    if (job) {
      job.status = 'completed';
      job.progress = 100;
      job.currentStep = 'Complete';
      job.result = {
        script,
        images,
        audioPath,
        animations,
        videoPath,
        metadata,
      };
    }
  } catch (error) {
    const job = jobs.get(jobId);
    if (job) {
      job.status = 'failed';
      job.error = error.message;
    }
    throw error;
  }
}

export function getGenerationStatus(req, res) {
  const { jobId } = req.params;
  const job = jobs.get(jobId);

  if (!job) {
    return res.status(404).json({ error: 'Job not found' });
  }

  res.json(job);
}
