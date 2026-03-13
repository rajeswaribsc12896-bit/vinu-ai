import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function generateYouTubeMetadata(idea, script) {
  const prompt = `Create YouTube Shorts metadata for a kids cartoon video about: "${idea}"

Script: ${script}

Character: Vinu the Elephant - a cute baby elephant character

Generate:
1. A catchy title (max 60 characters)
2. An engaging description (2-3 sentences)
3. 5-8 relevant hashtags

Format as JSON:
{
  "title": "Title here",
  "description": "Description here",
  "hashtags": ["hashtag1", "hashtag2", ...]
}`;

  try {
    const completion = await openai.chat.completions.create({
      model: 'gpt-4',
      messages: [
        {
          role: 'system',
          content: 'You are a YouTube content strategist. Always respond with valid JSON only.',
        },
        { role: 'user', content: prompt },
      ],
      temperature: 0.7,
    });

    const content = completion.choices[0].message.content;
    const jsonMatch = content.match(/\{[\s\S]*\}/);
    return JSON.parse(jsonMatch ? jsonMatch[0] : content);
  } catch (error) {
    console.error('Metadata generation error:', error);
    return {
      title: `Vinu the Elephant: ${idea.substring(0, 40)}`,
      description: `Watch Vinu the Elephant in this fun kids cartoon! ${script.substring(0, 100)}...`,
      hashtags: ['#VinutheElephant', '#KidsCartoon', '#YouTubeShorts', '#KidsAnimation', '#EducationalVideo'],
    };
  }
}
