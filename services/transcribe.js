const { createClient } = require('@deepgram/sdk');

// Initialize Deepgram client
const deepgram = createClient(process.env.DEEPGRAM_API_KEY);

/**
 * Transcribe audio using Deepgram AI
 * @param {string} audioUrl - URL of the audio file to transcribe
 * @returns {Promise<string>} - Transcribed text
 */
async function transcribeAudio(audioUrl) {
    try {
        console.log('Starting transcription for:', audioUrl);
        
        const { result, error } = await deepgram.listen.prerecorded.transcribeUrl(
            { url: audioUrl },
            {
                model: 'nova-2',
                language: 'ml', // Malayalam - change to 'en' for English
                punctuate: true,
                smart_format: true,
                paragraphs: true
            }
        );

        if (error) {
            console.error('Deepgram transcription error:', error);
            throw new Error(`Transcription failed: ${error.message}`);
        }

        if (!result) {
            throw new Error('No transcription result returned');
        }

        // Extract transcript from the response
        const transcript = result.results.channels[0].alternatives[0].transcript;
        const confidence = result.results.channels[0].alternatives[0].confidence;
        
        console.log('Transcription completed:', {
            transcript: transcript.substring(0, 100) + '...',
            confidence: confidence
        });

        return transcript;

    } catch (error) {
        console.error('Transcription service error:', error);
        // Return a default message if transcription fails
        return '[Transcription failed - audio file may be corrupted or unsupported format]';
    }
}

/**
 * Detect language of the audio (optional enhancement)
 * @param {string} audioUrl - URL of the audio file
 * @returns {Promise<string>} - Detected language code
 */
async function detectLanguage(audioUrl) {
    try {
        const { result, error } = await deepgram.listen.prerecorded.transcribeUrl(
            { url: audioUrl },
            {
                model: 'nova-2',
                detect_language: true,
                punctuate: true
            }
        );

        if (error) throw error;
        
        return result.results.channels[0].detected_language;
    } catch (error) {
        console.error('Language detection error:', error);
        return 'unknown';
    }
}

module.exports = {
    transcribeAudio,
    detectLanguage
};