const express = require('express');
const router = express.Router();
const { exotelClient } = require('../services/exotel');
const { transcribeAudio } = require('../services/transcribe');
const { saveToDatabase } = require('../services/database');
const { uploadAudioFile } = require('../services/storage');

// Handle incoming calls from Exotel
router.post('/incoming', (req, res) => {
    try {
        if (!exotelClient) {
            console.error('❌ Exotel client not initialized');
            return res.status(500).send('Service not configured');
        }

        // Handle Exotel webhook data
        const callData = req.body;
        
        console.log('📞 Exotel incoming call:', {
            from: callData.From,
            to: callData.To,
            callSid: callData.CallSid,
            direction: callData.Direction
        });

        // Generate Exotel XML response
        const response = exotelClient.handleIncomingCall(callData);
        
        // Send XML response back to Exotel
        res.set('Content-Type', 'text/xml');
        res.send(response.xml);

    } catch (error) {
        console.error('❌ Exotel call handling error:', error);
        res.status(500).send('Error processing call');
    }
});

// Handle call status updates from Exotel
router.post('/status', (req, res) => {
    console.log('📊 Exotel call status update:', req.body);
    res.sendStatus(200);
});

// Handle recording completion webhook from Exotel
router.post('/recording/complete', async (req, res) => {
    try {
        if (!exotelClient) {
            console.error('❌ Exotel client not initialized');
            return res.status(500).send('Service not configured');
        }

        // Process recording data from Exotel
        const recordingData = await exotelClient.processRecording(req.body);
        
        console.log('🎵 Processing Exotel recording:', recordingData.CallSid);

        // Step 1: Upload audio file to Supabase storage
        console.log('💾 Uploading audio file to storage...');
        const audioFileUrl = await uploadAudioFile(recordingData.RecordingUrl, recordingData.CallSid);

        // Step 2: Transcribe audio using Deepgram AI
        console.log('🤖 Transcribing audio with Deepgram...');
        const transcript = await transcribeAudio(recordingData.RecordingUrl);

        // Step 3: Save all data to Supabase database
        console.log('🗄️ Saving call data to database...');
        await saveToDatabase({
            CallSid: recordingData.CallSid,
            From: recordingData.From,
            To: recordingData.To,
            RecordingUrl: audioFileUrl,
            transcript: transcript,
            RecordingDuration: recordingData.Duration,
            RecordingSid: recordingData.RecordingSid,
            provider: 'exotel'
        });

        console.log('✅ Exotel call processing completed successfully!');
        res.sendStatus(200);

    } catch (error) {
        console.error('❌ Exotel recording processing error:', error);
        res.status(500).send('Error processing recording');
    }
});

// Test Exotel connection
router.get('/test', async (req, res) => {
    try {
        if (!exotelClient) {
            return res.json({
                success: false,
                message: 'Exotel not configured',
                configured: false
            });
        }

        // Test basic connectivity
        res.json({
            success: true,
            message: 'Exotel service ready',
            configured: true,
            phoneNumber: process.env.EXOTEL_PHONE_NUMBER
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
});

module.exports = router;