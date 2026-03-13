export interface Scene {
  number: number;
  description: string;
  narration: string;
}

export interface Script {
  scenes: Scene[];
  fullScript: string;
}

export interface GeneratedImage {
  sceneNumber: number;
  filename: string;
  path: string;
  url: string;
}

export interface Animation {
  sceneNumber: number;
  filename: string;
  path: string;
  url: string;
  sourceImage: string;
}

export interface AudioInfo {
  filename: string;
  path: string;
  url: string;
}

export interface VideoInfo {
  filename: string;
  path: string;
  url: string;
}

export interface Metadata {
  title: string;
  description: string;
  hashtags: string[];
}

export interface GenerationResult {
  script: Script;
  images: GeneratedImage[];
  audioPath: AudioInfo;
  animations: Animation[];
  videoPath: VideoInfo;
  metadata: Metadata;
}

export interface JobStatus {
  status: 'started' | 'completed' | 'failed';
  progress: number;
  currentStep: string;
  idea: string;
  result: GenerationResult | null;
  error: string | null;
}
