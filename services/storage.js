const { createClient } = require('@supabase/supabase-js');
const axios = require('axios');

// Initialize Supabase client for storage
const supabase = createClient(
    process.env.SUPABASE_URL,
    process.env.SUPABASE_SERVICE_ROLE_KEY
);

/**
 * Upload audio file to Supabase storage
 * @param {string} twilioRecordingUrl - URL of the recording from Twilio
 * @param {string} callSid - Twilio Call SID for unique naming
 * @returns {Promise<string>} - URL of uploaded file
 */
async function uploadAudioFile(twilioRecordingUrl, callSid) {
    try {
        console.log('Downloading audio file from Twilio...');
        
        // Download the audio file from Twilio
        const response = await axios({
            method: 'GET',
            url: twilioRecordingUrl,
            responseType: 'arraybuffer'
        });

        // Get file extension from Twilio URL (usually .wav or .mp3)
        const fileExtension = twilioRecordingUrl.split('.').pop() || 'wav';
        const fileName = `call_${callSid}.${fileExtension}`;
        
        console.log(`Uploading ${fileName} to Supabase storage...`);

        // Upload to Supabase storage
        const { data, error } = await supabase.storage
            .from('recordings')
            .upload(fileName, response.data, {
                contentType: response.headers['content-type'] || 'audio/wav',
                upsert: false // Don't overwrite existing files
            });

        if (error) {
            console.error('Storage upload error:', error);
            throw new Error(`Storage upload failed: ${error.message}`);
        }

        // Get public URL for the uploaded file
        const { data: { publicUrl } } = supabase.storage
            .from('recordings')
            .getPublicUrl(fileName);

        console.log('✅ Audio file uploaded successfully:', publicUrl);
        return publicUrl;

    } catch (error) {
        console.error('❌ Audio upload error:', error);
        throw error;
    }
}

/**
 * Create recordings bucket if it doesn't exist
 * Run this once during setup
 */
async function createRecordingsBucket() {
    try {
        const { data, error } = await supabase.storage.createBucket('recordings', {
            public: true, // Make files publicly accessible
            fileSizeLimit: 10485760, // 10MB limit
            allowedMimeTypes: ['audio/wav', 'audio/mp3', 'audio/mpeg']
        });

        if (error && error.message.includes('already exists')) {
            console.log('✅ Recordings bucket already exists');
            return true;
        }

        if (error) {
            console.error('Bucket creation error:', error);
            throw error;
        }

        console.log('✅ Recordings bucket created successfully');
        return true;

    } catch (error) {
        console.error('❌ Bucket creation error:', error);
        throw error;
    }
}

/**
 * Get all recordings from storage
 * @returns {Promise<Array>} - List of files
 */
async function listRecordings() {
    try {
        const { data, error } = await supabase.storage
            .from('recordings')
            .list();

        if (error) {
            console.error('Storage list error:', error);
            throw new Error(`Storage list failed: ${error.message}`);
        }

        return data;

    } catch (error) {
        console.error('❌ Storage list error:', error);
        throw error;
    }
}

/**
 * Delete a recording file
 * @param {string} fileName - Name of the file to delete
 * @returns {Promise<Object>} - Deletion result
 */
async function deleteRecording(fileName) {
    try {
        const { data, error } = await supabase.storage
            .from('recordings')
            .remove([fileName]);

        if (error) {
            console.error('Storage delete error:', error);
            throw new Error(`Storage delete failed: ${error.message}`);
        }

        console.log('✅ Recording deleted:', fileName);
        return data;

    } catch (error) {
        console.error('❌ Storage delete error:', error);
        throw error;
    }
}

module.exports = {
    uploadAudioFile,
    createRecordingsBucket,
    listRecordings,
    deleteRecording
};