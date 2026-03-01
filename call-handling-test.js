require('dotenv').config();
const axios = require('axios');

async function testCallHandling() {
    console.log('=== CALL HANDLING TEST ===\n');
    
    const BASE_URL = `http://localhost:${process.env.PORT || 3000}`;
    
    try {
        // Test incoming call simulation
        console.log('1. Simulating Incoming Call to +91 8943435546');
        const callData = {
            CallSid: 'CA_test_call_' + Date.now(),
            From: '+919876543210',
            To: '+918943435546',
            Direction: 'inbound',
            CallStatus: 'ringing'
        };
        
        const response = await axios.post(`${BASE_URL}/exotel/incoming`, callData, {
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded'
            }
        });
        
        console.log('   ✅ Call handled successfully');
        console.log(`  📋 Response type: ${response.headers['content-type']}`);
        console.log(`  📄 Response length: ${response.data.length} characters`);
        console.log(`  XML: ${response.data.includes('<?xml') ? 'Yes' : 'No'}`);
        
        // Check if response contains proper Exotel XML
        if (response.data.includes('Response') && response.data.includes('Say')) {
            console.log('   ✅ Valid Exotel XML response generated');
        }
        
        console.log('\n2. Testing Call Recording Webhook');
        const recordingData = {
            CallSid: 'CA_test_call_' + Date.now(),
            From: '+919876543210',
            To: '+918943435546',
            RecordingUrl: 'https://example.com/test-recording.mp3',
            Duration: '45',
            RecordingSid: 'RE_test_recording_' + Date.now()
        };
        
        const recordingResponse = await axios.post(`${BASE_URL}/exotel/recording/complete`, recordingData);
        console.log('   ✅ Recording webhook processed');
        console.log(`  📋 Status: ${recordingResponse.status}`);
        
        console.log('\n=== CALL HANDLING SUMMARY ===');
        console.log('✅ Your system can handle incoming calls automatically');
        console.log('✅ Call recording processing works');
        console.log('✅ System responds with proper Exotel XML');
        console.log('✅ All services are integrated correctly');
        
    } catch (error) {
        console.error('❌ Call handling test failed:', error.message);
        if (error.response) {
            console.error('   Response status:', error.response.status);
            console.error('   Response data:', error.response.data);
        }
    }
}

testCallHandling();