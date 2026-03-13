import OpenAI from 'openai';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function generateImages(scenes) {
  const generatedImages = [];

  for (const scene of scenes) {
    const imagePrompt = `A cute baby elephant named Vinu in a kids cartoon scene. ${scene.description}.

Character details:
- Light blue baby elephant
- Big round expressive eyes
- Small round body
- Large floppy ears
- Very cute and friendly

Style: 3D kids cartoon animation, Pixar style, bright colorful playground background, soft lighting, child-friendly, vertical orientation 9:16 aspect ratio, high quality digital art`;

    try {
      const response = await openai.images.generate({
        model: 'dall-e-3',
        prompt: imagePrompt,
        n: 1,
        size: '1024x1792',
        quality: 'standard',
      });

      const imageUrl = response.data[0].url;

      const imageResponse = await fetch(imageUrl);
      const arrayBuffer = await imageResponse.arrayBuffer();
      const buffer = Buffer.from(arrayBuffer);

      const timestamp = Date.now();
      const filename = `scene_${scene.number}_${timestamp}.png`;
      const filepath = path.join(__dirname, '../../../generated-images', filename);

      fs.writeFileSync(filepath, buffer);

      generatedImages.push({
        sceneNumber: scene.number,
        filename,
        path: filepath,
        url: `/generated-images/${filename}`,
      });

      await new Promise(resolve => setTimeout(resolve, 1000));
    } catch (error) {
      console.error(`Error generating image for scene ${scene.number}:`, error);
      throw new Error(`Failed to generate image for scene ${scene.number}`);
    }
  }

  return generatedImages;
}
