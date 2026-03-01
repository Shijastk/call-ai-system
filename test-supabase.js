require('dotenv').config();
const { createClient } = require('@supabase/supabase-js');

console.log('Testing Supabase connection...');
console.log('URL:', process.env.SUPABASE_URL);
console.log('Key exists:', !!process.env.SUPABASE_SERVICE_ROLE_KEY);

try {
    const supabase = createClient(
        process.env.SUPABASE_URL,
        process.env.SUPABASE_SERVICE_ROLE_KEY
    );
    
    console.log('Supabase client created successfully!');
    
    // Test the connection
    supabase.from('calls').select('count').limit(1)
        .then(result => {
            console.log('Database connection test result:', result);
        })
        .catch(error => {
            console.log('Database connection error:', error.message);
        });
        
} catch (error) {
    console.error('Supabase client creation error:', error.message);
}