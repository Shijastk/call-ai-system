require('dotenv').config();
const { createClient } = require('@supabase/supabase-js');

async function testDatabaseTable() {
    console.log('=== DATABASE TABLE TEST ===');
    
    const supabase = createClient(
        process.env.SUPABASE_URL,
        process.env.SUPABASE_SERVICE_ROLE_KEY
    );

    try {
        // Test 1: Check if table exists by querying it
        console.log('1. Testing table access...');
        const { data, error } = await supabase
            .from('calls')
            .select('id')
            .limit(1);

        if (error) {
            console.log('❌ Table access error:', error.message);
            if (error.code === '42P01') {
                console.log('💡 Table does not exist. Creating it now...');
                await createTable(supabase);
            }
        } else {
            console.log('✅ Table exists and is accessible!');
            console.log('Current record count:', data.length);
        }

        // Test 2: Test insert operation
        console.log('\n2. Testing insert operation...');
        const testRecord = {
            call_sid: 'TEST_SID_' + Date.now(),
            caller_number: '+1234567890',
            called_number: '+0987654321',
            call_status: 'test',
            duration_seconds: 30,
            transcript: 'This is a test transcription'
        };

        const { data: insertData, error: insertError } = await supabase
            .from('calls')
            .insert([testRecord])
            .select();

        if (insertError) {
            console.log('❌ Insert failed:', insertError.message);
        } else {
            console.log('✅ Insert successful!');
            console.log('Test record ID:', insertData[0].id);
            
            // Clean up test record
            await supabase.from('calls').delete().eq('id', insertData[0].id);
            console.log('✅ Test record cleaned up');
        }

    } catch (error) {
        console.error('❌ Database test failed:', error.message);
    }
}

async function createTable(supabase) {
    console.log('Creating calls table...');
    
    // Since we can't use exec_sql, let's try creating the table directly
    const createTableSQL = `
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
    `;

    // This approach requires running SQL in the Supabase dashboard
    console.log('Please run this SQL in your Supabase SQL Editor:');
    console.log(createTableSQL);
    
    console.log('\nOr visit: https://supabase.com/dashboard/project/hfwqvltpochcwsltdxgj/sql');
}

testDatabaseTable();