require('dotenv').config();

console.log('=== COMPLETE ENVIRONMENT TEST ===');
console.log('TWILIO_ACCOUNT_SID:', process.env.TWILIO_ACCOUNT_SID ? 'SET' : 'MISSING');
console.log('TWILIO_AUTH_TOKEN:', process.env.TWILIO_AUTH_TOKEN ? 'SET' : 'MISSING');
console.log('TWILIO_PHONE_NUMBER:', process.env.TWILIO_PHONE_NUMBER || 'NOT SET');
console.log('SUPABASE_URL:', process.env.SUPABASE_URL || 'NOT SET');
console.log('SUPABASE_SERVICE_ROLE_KEY:', process.env.SUPABASE_SERVICE_ROLE_KEY ? 'SET' : 'MISSING');
console.log('DEEPGRAM_API_KEY:', process.env.DEEPGRAM_API_KEY ? 'SET' : 'MISSING');
console.log('PORT:', process.env.PORT || '3000 (default)');
console.log('BASE_URL:', process.env.BASE_URL || 'http://localhost:3000');

// Check if all required variables are present
const requiredVars = [
    'TWILIO_ACCOUNT_SID',
    'TWILIO_AUTH_TOKEN', 
    'SUPABASE_URL',
    'SUPABASE_SERVICE_ROLE_KEY',
    'DEEPGRAM_API_KEY'
];

const missingVars = requiredVars.filter(varName => !process.env[varName]);

console.log('\n=== STATUS ===');
if (missingVars.length === 0) {
    console.log('✅ All required environment variables are set!');
} else {
    console.log('❌ Missing required variables:', missingVars);
}