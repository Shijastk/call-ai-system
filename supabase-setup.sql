-- Run this SQL in your Supabase SQL Editor
-- Go to: Supabase Dashboard → SQL Editor → New Query

-- Create the calls table
CREATE TABLE IF NOT EXISTS calls (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    call_sid TEXT UNIQUE NOT NULL,
    caller_number TEXT,
    called_number TEXT,
    call_status TEXT DEFAULT 'pending',
    duration_seconds INTEGER DEFAULT 0,
    recording_url TEXT,
    recording_sid TEXT,
    transcript TEXT,
    transcript_confidence FLOAT,
    language_detected TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable Row Level Security
ALTER TABLE calls ENABLE ROW LEVEL SECURITY;

-- Create policy to allow all operations for service role
CREATE POLICY "Allow all operations for service role" ON calls 
FOR ALL USING (true);

-- Create index for fast search
CREATE INDEX IF NOT EXISTS idx_calls_caller ON calls(caller_number);
CREATE INDEX IF NOT EXISTS idx_calls_created ON calls(created_at DESC);

-- Create storage bucket for recordings
-- Run this in the Storage section of your Supabase dashboard:
-- Bucket name: recordings
-- Public: Yes
-- File size limit: 10MB
-- Allowed MIME types: audio/wav, audio/mp3, audio/mpeg

SELECT '✅ Database setup completed successfully!' as result;