const express = require('express');
const router = express.Router();

// Test endpoint to simulate Exotel call handling
router.post('/incoming', (req, res) => {
    console.log('📞 Test call received:', req.body);
    
    // Simulate Exotel XML response
    const xmlResponse = `<?xml version="1.0" encoding="UTF-8"?>
<Response>
    <Say language="en-IN" voice="female">
        Hello! This is a test call. Please leave your message after the beep.
    </Say>
    <Record 
        maxLength="60"
        finishOnKey="#"
        recordingStatusCallback="/exotel/test-recording"
        transcribe="false"
    />
</Response>`;

    console.log('✅ Test call response sent');
    res.set('Content-Type', 'text/xml');
    res.send(xmlResponse);
});

// Test recording endpoint
router.post('/test-recording', (req, res) => {
    console.log('🎵 Test recording completed:', req.body);
    res.sendStatus(200);
});

// Test GET endpoint
router.get('/incoming', (req, res) => {
    res.json({
        status: 'success',
        message: 'Exotel test endpoint working',
        your_phone_number: process.env.EXOTEL_PHONE_NUMBER || '+918943435546',
        provider: 'exotel-test-mode'
    });
});

module.exports = router;