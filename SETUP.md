# Quick Setup Guide

Follow these steps to get Vinu AI Cartoon Generator running on your machine.

## Step 1: Install FFmpeg

**macOS:**
```bash
brew install ffmpeg
```

**Ubuntu/Debian:**
```bash
sudo apt update && sudo apt install ffmpeg -y
```

**Windows:**
1. Download FFmpeg from https://ffmpeg.org/download.html
2. Extract and add to system PATH

Verify installation:
```bash
ffmpeg -version
```

## Step 2: Install Node.js Dependencies

```bash
# Install frontend dependencies
npm install

# Install backend dependencies
cd backend
npm install
cd ..
```

## Step 3: Get OpenAI API Key

1. Go to https://platform.openai.com/api-keys
2. Sign in or create an account
3. Click "Create new secret key"
4. Copy the key (you won't see it again!)

## Step 4: Configure Backend

Create `backend/.env` file:

```bash
cd backend
cp .env.example .env
```

Edit `backend/.env` and add your OpenAI API key:
```env
OPENAI_API_KEY=sk-your-actual-key-here
PORT=3001
```

## Step 5: Start the Application

Open **two terminal windows**:

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```

Wait for: "🐘 Vinu AI Backend running on port 3001"

**Terminal 2 - Frontend:**
```bash
npm run dev
```

## Step 6: Open in Browser

Open http://localhost:5173

You should see the Vinu AI Cartoon Generator interface!

## Step 7: Generate Your First Video

1. Enter a cartoon idea like:
   - "Vinu learns to count numbers"
   - "Vinu makes new friends at the playground"
   - "Vinu discovers the importance of sharing"

2. Click "Generate Cartoon Video"

3. Wait 2-3 minutes while the AI:
   - Writes a script (GPT-4)
   - Creates 4 cartoon images (DALL-E 3)
   - Generates voice narration (OpenAI TTS)
   - Renders the final video (FFmpeg)

4. Watch and download your video!

## Troubleshooting

### "Failed to generate script" error
- Check your OpenAI API key is correct in `backend/.env`
- Verify you have API credits available
- Ensure you have access to GPT-4 and DALL-E 3

### "FFmpeg error" during video rendering
- Verify FFmpeg is installed: `ffmpeg -version`
- Make sure FFmpeg is in your system PATH

### Backend connection error
- Ensure backend is running on port 3001
- Check no other service is using port 3001

### Port already in use
- Frontend: Change port in vite.config.ts
- Backend: Change PORT in backend/.env

## Cost Estimate

Each video generation costs approximately **$0.55**:
- Script (GPT-4): ~$0.03
- Images (DALL-E 3): ~$0.48 (4 images)
- Voice (TTS): ~$0.02

Make sure you have sufficient OpenAI credits!

## Next Steps

- Customize Vinu's appearance in the prompts
- Adjust video duration in the services
- Add more scenes for longer videos
- Experiment with different animation styles

Happy cartoon making! 🐘✨
