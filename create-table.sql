-- COPY EVERYTHING BELOW THIS LINE --
-- Run this in your Supabase SQL Editor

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

-- Enable Row Level Security for security
ALTER TABLE calls ENABLE ROW LEVEL SECURITY;

-- Create policy to allow all operations (since we're using service role key)
CREATE POLICY "Allow all operations" ON calls 
FOR ALL USING (true);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_calls_caller ON calls(caller_number);
CREATE INDEX IF NOT EXISTS idx_calls_created ON calls(created_at DESC);

-- Test the table
INSERT INTO calls (call_sid, caller_number, called_number, call_status, duration_seconds, transcript)
VALUES ('TEST_SID_123', '+1234567890', '+0987654321', 'completed', 45, 'This is a test call transcription');

SELECT '✅ Database table setup completed successfully!' as result;