const express = require('express');
const router = express.Router();
const { transcribeAudio } = require('../services/transcribe');
const { saveToDatabase } = require('../services/database');
const { uploadAudioFile } = require('../services/storage');

// Handle recording completion webhook
router.post('/complete', async (req, res) => {
    try {
        const { 
            CallSid, 
            From, 
            To, 
            RecordingUrl, 
            RecordingDuration,
            RecordingSid
        } = req.body;

        console.log('🎵 Recording completed:', {
            callSid: CallSid,
            from: From,
            to: To,
            duration: RecordingDuration,
            recordingUrl: RecordingUrl
        });

        // Step 1: Download and upload audio file to Supabase storage
        console.log('💾 Uploading audio file to storage...');
        const audioFileUrl = await uploadAudioFile(RecordingUrl, CallSid);

        // Step 2: Transcribe audio using Deepgram AI
        console.log('🤖 Transcribing audio with Deepgram...');
        const transcript = await transcribeAudio(RecordingUrl);

        // Step 3: Save all data to Supabase database
        console.log('🗄️ Saving call data to database...');
        await saveToDatabase({
            CallSid,
            From,
            To,
            RecordingUrl: audioFileUrl, // Use our stored URL
            transcript,
            RecordingDuration,
            RecordingSid
        });

        console.log('✅ Call processing completed successfully!');
        res.sendStatus(200);

    } catch (error) {
        console.error('❌ Error processing recording:', error);
        res.status(500).send('Error processing recording');
    }
});

module.exports = router;