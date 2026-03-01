const { createClient } = require('@supabase/supabase-js');

// Initialize Supabase client
const supabase = createClient(
    process.env.SUPABASE_URL,
    process.env.SUPABASE_SERVICE_ROLE_KEY // Use service role for full access
);

/**
 * Save call data to Supabase database
 * @param {Object} callData - Call information to save
 * @returns {Promise<Object>} - Database response
 */
async function saveToDatabase(callData) {
    try {
        const { 
            CallSid, 
            From, 
            To, 
            RecordingUrl, 
            transcript, 
            RecordingDuration,
            RecordingSid
        } = callData;

        const { data, error } = await supabase
            .from('calls')
            .insert([{
                call_sid: CallSid,
                caller_number: From,
                called_number: To,
                recording_url: RecordingUrl,
                duration_seconds: parseInt(RecordingDuration) || 0,
                transcript: transcript,
                call_status: 'completed',
                recording_sid: RecordingSid,
                created_at: new Date().toISOString()
            }])
            .select();

        if (error) {
            console.error('Database insert error:', error);
            throw new Error(`Database error: ${error.message}`);
        }

        console.log('✅ Call data saved to database:', data[0].id);
        return data[0];

    } catch (error) {
        console.error('❌ Database service error:', error);
        throw error;
    }
}

/**
 * Get all calls from database
 * @returns {Promise<Array>} - Array of call records
 */
async function getAllCalls() {
    try {
        const { data, error } = await supabase
            .from('calls')
            .select('*')
            .order('created_at', { ascending: false });

        if (error) {
            console.error('Database query error:', error);
            throw new Error(`Database query error: ${error.message}`);
        }

        return data;

    } catch (error) {
        console.error('❌ Database query error:', error);
        throw error;
    }
}

/**
 * Get call by ID
 * @param {string} callId - Call record ID
 * @returns {Promise<Object>} - Call record
 */
async function getCallById(callId) {
    try {
        const { data, error } = await supabase
            .from('calls')
            .select('*')
            .eq('id', callId)
            .single();

        if (error) {
            console.error('Database query error:', error);
            throw new Error(`Database query error: ${error.message}`);
        }

        return data;

    } catch (error) {
        console.error('❌ Database query error:', error);
        throw error;
    }
}

/**
 * Update call status
 * @param {string} callSid - Twilio Call SID
 * @param {string} status - New status
 * @returns {Promise<Object>} - Updated record
 */
async function updateCallStatus(callSid, status) {
    try {
        const { data, error } = await supabase
            .from('calls')
            .update({ call_status: status })
            .eq('call_sid', callSid)
            .select();

        if (error) {
            console.error('Database update error:', error);
            throw new Error(`Database update error: ${error.message}`);
        }

        return data[0];

    } catch (error) {
        console.error('❌ Database update error:', error);
        throw error;
    }
}

/**
 * Delete call record
 * @param {string} callId - Call record ID
 * @returns {Promise<Object>} - Deletion result
 */
async function deleteCall(callId) {
    try {
        const { data, error } = await supabase
            .from('calls')
            .delete()
            .eq('id', callId);

        if (error) {
            console.error('Database delete error:', error);
            throw new Error(`Database delete error: ${error.message}`);
        }

        return data;

    } catch (error) {
        console.error('❌ Database delete error:', error);
        throw error;
    }
}

module.exports = {
    saveToDatabase,
    getAllCalls,
    getCallById,
    updateCallStatus,
    deleteCall
};