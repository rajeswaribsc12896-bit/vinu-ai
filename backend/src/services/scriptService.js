import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function generateScript(idea) {
  const prompt = `Create a 20-second kids cartoon script based on this idea: "${idea}"

The main character is Vinu the Elephant - a cute baby elephant with:
- Light blue color
- Big round eyes
- Small round body
- Large floppy ears
- Friendly, playful personality

Split the script into exactly 4 scenes (5 seconds each).
Each scene should be simple, kid-friendly, and educational or fun.
Use simple language suitable for young children.

Format your response as JSON:
{
  "scenes": [
    {"number": 1, "description": "Scene description", "narration": "What is said"},
    {"number": 2, "description": "Scene description", "narration": "What is said"},
    {"number": 3, "description": "Scene description", "narration": "What is said"},
    {"number": 4, "description": "Scene description", "narration": "What is said"}
  ]
}`;

  try {
    const completion = await openai.chat.completions.create({
      model: 'gpt-4',
      messages: [
        {
          role: 'system',
          content: 'You are a creative kids cartoon scriptwriter. Always respond with valid JSON only.',
        },
        { role: 'user', content: prompt },
      ],
      temperature: 0.8,
    });

    const content = completion.choices[0].message.content;
    const jsonMatch = content.match(/\{[\s\S]*\}/);
    const parsed = JSON.parse(jsonMatch ? jsonMatch[0] : content);

    const fullScript = parsed.scenes.map(s => s.narration).join(' ');

    return {
      scenes: parsed.scenes,
      fullScript,
    };
  } catch (error) {
    console.error('Script generation error:', error);
    throw new Error('Failed to generate script. Please check your OpenAI API key.');
  }
}
