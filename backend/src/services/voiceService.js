import OpenAI from 'openai';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function generateVoiceNarration(script) {
  try {
    const timestamp = Date.now();
    const filename = `narration_${timestamp}.mp3`;
    const filepath = path.join(__dirname, '../../../generated-audio', filename);

    const mp3 = await openai.audio.speech.create({
      model: 'tts-1',
      voice: 'nova',
      input: script,
      speed: 0.95,
    });

    const buffer = Buffer.from(await mp3.arrayBuffer());
    fs.writeFileSync(filepath, buffer);

    return {
      filename,
      path: filepath,
      url: `/generated-audio/${filename}`,
    };
  } catch (error) {
    console.error('Voice generation error:', error);
    throw new Error('Failed to generate voice narration');
  }
}
