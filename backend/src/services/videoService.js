import ffmpeg from 'fluent-ffmpeg';
import path from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export async function renderVideo(animations, audioInfo) {
  return new Promise((resolve, reject) => {
    const timestamp = Date.now();
    const filename = `final_video_${timestamp}.mp4`;
    const outputPath = path.join(__dirname, '../../../generated-videos', filename);

    const imagePaths = animations.map(a => a.sourceImage);

    const concatListPath = path.join(__dirname, '../../../generated-videos', `concat_${timestamp}.txt`);
    const concatContent = imagePaths
      .map(imgPath => `file '${path.relative(path.dirname(concatListPath), imgPath)}'
duration 5`)
      .join('\n');

    fs.writeFileSync(concatListPath, concatContent);

    const command = ffmpeg();

    command
      .input(concatListPath)
      .inputOptions(['-f concat', '-safe 0'])
      .inputOptions(['-framerate 1/5'])
      .input(audioInfo.path)
      .outputOptions([
        '-c:v libx264',
        '-pix_fmt yuv420p',
        '-vf scale=1080:1920:force_original_aspect_ratio=decrease,pad=1080:1920:(ow-iw)/2:(oh-ih)/2,fps=30',
        '-c:a aac',
        '-shortest',
        '-movflags +faststart'
      ])
      .output(outputPath)
      .on('end', () => {
        fs.unlinkSync(concatListPath);
        resolve({
          filename,
          path: outputPath,
          url: `/generated-videos/${filename}`,
        });
      })
      .on('error', (err) => {
        if (fs.existsSync(concatListPath)) {
          fs.unlinkSync(concatListPath);
        }
        console.error('FFmpeg error:', err);
        reject(new Error('Failed to render video'));
      })
      .run();
  });
}
