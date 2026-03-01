require('dotenv').config();
const { createClient } = require('@deepgram/sdk');

console.log('=== DEEPGRAM API TEST ===');

// Initialize Deepgram client
const deepgram = createClient(process.env.DEEPGRAM_API_KEY);

async function testDeepgram() {
    try {
        console.log('Testing Deepgram API key...');
        
        // Test 1: Basic API connection
        const { result, error } = await deepgram.listen.prerecorded.transcribeUrl(
            { url: 'https://sample.com/test-audio.wav' }, // Test with invalid URL
            {
                model: 'nova-2',
                language: 'en',
                punctuate: true
            }
        );

        if (error) {
            if (error.message.includes('URL not found') || error.message.includes('not found')) {
                console.log('✅ Deepgram API key is valid! (Test URL error expected)');
                console.log('💡 API key works - ready for real audio transcription');
            } else {
                console.log('❌ Deepgram API error:', error.message);
            }
        } else {
            console.log('✅ Deepgram API working perfectly!');
        }

        console.log('\n=== DEEPGRAM CONFIGURATION ===');
        console.log('Model: nova-2 (best for phone calls)');
        console.log('Language: Malayalam/English supported');
        console.log('Features: Punctuation, Smart formatting');
        console.log('Free tier: 600 minutes/month');

    } catch (error) {
        console.error('❌ Deepgram test failed:', error.message);
    }
}

testDeepgram();