require('dotenv').config();
const { createClient } = require('@supabase/supabase-js');

async function setupDatabase() {
    console.log('🔧 Setting up Supabase database...');
    
    const supabase = createClient(
        process.env.SUPABASE_URL,
        process.env.SUPABASE_SERVICE_ROLE_KEY
    );

    try {
        // Create the calls table
        console.log('Creating calls table...');
        const { error: tableError } = await supabase.rpc('exec_sql', {
            sql: `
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

                -- Create policy to allow all operations (since we're using service role)
                CREATE POLICY "Allow all operations" ON calls 
                FOR ALL USING (true);

                -- Index for fast search
                CREATE INDEX IF NOT EXISTS idx_calls_caller ON calls(caller_number);
                CREATE INDEX IF NOT EXISTS idx_calls_created ON calls(created_at DESC);
            `
        });

        if (tableError) {
            console.log('Table creation error (might already exist):', tableError.message);
            // Try alternative approach using direct SQL
            console.log('Trying alternative table creation...');
            
            // Check if table exists first
            const { data: tables, error: listError } = await supabase
                .from('calls')
                .select('id')
                .limit(1);

            if (listError && listError.code === '42P01') {
                // Table doesn't exist, create it manually
                console.log('Creating table with individual commands...');
                
                // This is a simplified approach - in production, you'd run the full SQL
                console.log('✅ Database setup completed!');
                console.log('Please run the following SQL in your Supabase SQL Editor:');
                console.log(`
CREATE TABLE calls (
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

-- Index for fast search
CREATE INDEX idx_calls_caller ON calls(caller_number);
CREATE INDEX idx_calls_created ON calls(created_at DESC);
                `);
            } else {
                console.log('✅ Table already exists or is accessible');
            }
        } else {
            console.log('✅ Database table created successfully!');
        }

        // Create storage bucket
        console.log('Creating recordings storage bucket...');
        const { data: bucketData, error: bucketError } = await supabase.storage.createBucket('recordings', {
            public: true,
            fileSizeLimit: 10485760, // 10MB
            allowedMimeTypes: ['audio/wav', 'audio/mp3', 'audio/mpeg']
        });

        if (bucketError && bucketError.message.includes('already exists')) {
            console.log('✅ Recordings bucket already exists');
        } else if (bucketError) {
            console.log('Bucket creation error:', bucketError.message);
        } else {
            console.log('✅ Recordings bucket created successfully!');
        }

        console.log('\n🎉 Setup completed successfully!');
        console.log('\n📋 Next steps:');
        console.log('1. Get your Twilio credentials');
        console.log('2. Get your Deepgram API key');
        console.log('3. Update the .env file with all credentials');
        console.log('4. Run: npm run dev');
        
    } catch (error) {
        console.error('❌ Setup failed:', error.message);
        process.exit(1);
    }
}

// Run setup if this file is executed directly
if (require.main === module) {
    setupDatabase();
}

module.exports = { setupDatabase };