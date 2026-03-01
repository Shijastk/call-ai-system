const express = require('express');
const router = express.Router();
const VoiceResponse = require('twilio').twiml.VoiceResponse;

// Handle incoming calls
router.post('/incoming', (req, res) => {
    console.log('📞 Incoming call received:', {
        from: req.body.From,
        to: req.body.To,
        callSid: req.body.CallSid
    });

    const twiml = new VoiceResponse();
    
    // Greet the caller and record their message
    twiml.say('Hello! Please leave your message after the beep.', { voice: 'Polly.Aditi' });
    
    // Record the call
    twiml.record({
        maxLength: 120, // max 2 minutes
        recordingStatusCallback: '/recording/complete',
        transcribe: false // we use our own free AI
    });

    // Set content type and send response
    res.type('text/xml');
    res.send(twiml.toString());
});

// Handle call status updates
router.post('/status', (req, res) => {
    console.log('📊 Call status update:', req.body);
    res.sendStatus(200);
});

module.exports = router;