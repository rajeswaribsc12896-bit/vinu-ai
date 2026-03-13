# Vinu AI Cartoon Generator

An AI-powered web application that automatically generates 15-30 second kids cartoon videos for YouTube Shorts featuring Vinu the Elephant.

## Features

- **Script Generation**: AI-powered script writing using OpenAI GPT-4
- **Image Generation**: Creates cartoon images for each scene using DALL-E 3
- **Voice Narration**: Generates kid-friendly narration with OpenAI TTS
- **Video Rendering**: Combines all elements into a vertical video (9:16) using FFmpeg
- **YouTube Metadata**: Auto-generates titles, descriptions, and hashtags
- **One-Click Workflow**: Complete video generation with a single button click

## Character: Vinu the Elephant

A cute baby elephant character with:
- Light blue color
- Big round eyes
- Small round body
- Large floppy ears
- Friendly, playful personality

## Tech Stack

- **Frontend**: React + TypeScript + Tailwind CSS
- **Backend**: Node.js + Express
- **AI Services**: OpenAI (GPT-4, DALL-E 3, TTS)
- **Video Processing**: FFmpeg
- **Database**: Supabase (for generation history)

## Prerequisites

1. **Node.js** (v18 or higher)
2. **FFmpeg** installed on your system
3. **OpenAI API Key** (with access to GPT-4 and DALL-E 3)

### Installing FFmpeg

**macOS:**
```bash
brew install ffmpeg
```

**Ubuntu/Debian:**
```bash
sudo apt update
sudo apt install ffmpeg
```

**Windows:**
Download from [ffmpeg.org](https://ffmpeg.org/download.html) and add to PATH

## Setup Instructions

### 1. Install Dependencies

**Frontend:**
```bash
npm install
```

**Backend:**
```bash
cd backend
npm install
cd ..
```

### 2. Configure Environment Variables

**Backend Configuration:**

Create `backend/.env`:
```env
OPENAI_API_KEY=your_openai_api_key_here
PORT=3001
```

Get your OpenAI API key from: https://platform.openai.com/api-keys

**Frontend Configuration (Optional):**

If you want to use Supabase for generation history, create `.env`:
```env
VITE_SUPABASE_URL=your_supabase_url_here
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key_here
```

### 3. Run the Application

**Start the Backend:**
```bash
cd backend
npm run dev
```

The backend will run on http://localhost:3001

**Start the Frontend:**

In a new terminal:
```bash
npm run dev
```

The frontend will run on http://localhost:5173

### 4. Generate Your First Cartoon

1. Open http://localhost:5173 in your browser
2. Enter a cartoon idea (e.g., "Vinu learns to share toys with friends")
3. Click "Generate Cartoon Video"
4. Wait for the magic to happen (usually 2-3 minutes)
5. Download your video when complete!

## Project Structure

```
project-root/
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Header.tsx
│   │   │   ├── IdeaInput.tsx
│   │   │   ├── ProgressBar.tsx
│   │   │   └── PreviewSection.tsx
│   │   ├── App.tsx
│   │   └── types.ts
│   └── package.json
├── backend/
│   ├── src/
│   │   ├── controllers/
│   │   │   └── cartoonController.js
│   │   ├── routes/
│   │   │   └── cartoon.js
│   │   ├── services/
│   │   │   ├── scriptService.js
│   │   │   ├── imageService.js
│   │   │   ├── voiceService.js
│   │   │   ├── animationService.js
│   │   │   ├── videoService.js
│   │   │   └── metadataService.js
│   │   └── server.js
│   └── package.json
├── generated-images/    (created automatically)
├── generated-clips/     (created automatically)
├── generated-audio/     (created automatically)
└── generated-videos/    (created automatically)
```

## How It Works

1. **User Input**: User enters a cartoon idea
2. **Script Generation**: OpenAI GPT-4 creates a 4-scene script
3. **Image Generation**: DALL-E 3 generates images for each scene
4. **Voice Generation**: OpenAI TTS creates narration audio
5. **Video Assembly**: FFmpeg combines images and audio into video
6. **Metadata**: AI generates YouTube title, description, and hashtags

## API Endpoints

- `POST /api/cartoon/generate` - Start cartoon generation
- `GET /api/cartoon/status/:jobId` - Check generation status

## Cost Considerations

This application uses paid OpenAI APIs:
- GPT-4: ~$0.03 per request (script generation)
- DALL-E 3: ~$0.12 per image x 4 = $0.48
- TTS: ~$0.015 per 1000 characters

**Estimated cost per video: ~$0.55**

## Troubleshooting

**Video rendering fails:**
- Ensure FFmpeg is installed and accessible in PATH
- Check console for FFmpeg errors

**OpenAI API errors:**
- Verify your API key is correct
- Check you have credits available
- Ensure you have access to GPT-4 and DALL-E 3

**Backend connection errors:**
- Ensure backend is running on port 3001
- Check for port conflicts

## Future Enhancements

- User authentication
- Video history and gallery
- Custom character selection
- Advanced animation effects
- Direct YouTube upload
- Multiple language support

## License

MIT License

## Credits

Created with love for kids everywhere by Vinu AI Cartoon Generator
