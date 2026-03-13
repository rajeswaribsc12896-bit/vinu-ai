import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export async function generateAnimations(images) {
  const animations = [];

  for (const image of images) {
    const timestamp = Date.now();
    const filename = `clip_${image.sceneNumber}_${timestamp}.mp4`;
    const outputPath = path.join(__dirname, '../../../generated-clips', filename);

    animations.push({
      sceneNumber: image.sceneNumber,
      filename,
      path: outputPath,
      url: `/generated-clips/${filename}`,
      sourceImage: image.path,
    });
  }

  return animations;
}
