/*
  # Create cartoon generations table

  1. New Tables
    - `cartoon_generations`
      - `id` (uuid, primary key) - Unique identifier for each generation
      - `idea` (text) - The cartoon idea input by the user
      - `job_id` (text, unique) - Job ID for tracking generation status
      - `status` (text) - Generation status: started, completed, failed
      - `progress` (integer) - Progress percentage (0-100)
      - `current_step` (text) - Current processing step
      - `script` (jsonb) - Generated script with scenes
      - `images` (jsonb) - Array of generated image metadata
      - `audio_path` (jsonb) - Voice narration file metadata
      - `video_path` (jsonb) - Final video file metadata
      - `metadata` (jsonb) - YouTube metadata (title, description, hashtags)
      - `error` (text) - Error message if generation failed
      - `created_at` (timestamptz) - When the generation was started
      - `completed_at` (timestamptz) - When the generation completed
  
  2. Security
    - Enable RLS on `cartoon_generations` table
    - Add policy for public access (since no auth is required for this demo)
*/

CREATE TABLE IF NOT EXISTS cartoon_generations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  idea text NOT NULL,
  job_id text UNIQUE NOT NULL,
  status text NOT NULL DEFAULT 'started',
  progress integer DEFAULT 0,
  current_step text DEFAULT 'Initializing',
  script jsonb,
  images jsonb,
  audio_path jsonb,
  video_path jsonb,
  metadata jsonb,
  error text,
  created_at timestamptz DEFAULT now(),
  completed_at timestamptz
);

ALTER TABLE cartoon_generations ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow public read access"
  ON cartoon_generations
  FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Allow public insert access"
  ON cartoon_generations
  FOR INSERT
  TO public
  WITH CHECK (true);

CREATE POLICY "Allow public update access"
  ON cartoon_generations
  FOR UPDATE
  TO public
  USING (true)
  WITH CHECK (true);
