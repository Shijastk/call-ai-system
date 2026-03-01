const axios = require('axios');

class ExotelClient {
    constructor(sid, token, phoneNumber) {
        this.sid = sid;
        this.token = token;
        this.phoneNumber = phoneNumber;
        this.baseUrl = `https://api.exotel.com/v1/Accounts/${sid}`;
        this.auth = {
            username: sid,
            password: token
        };
    }

    /**
     * Handle incoming call webhook from Exotel
     * @param {Object} callData - Call data from Exotel webhook
     * @returns {Object} - Exotel XML response
     */
    handleIncomingCall(callData) {
        console.log('📞 Exotel incoming call:', callData);
        
        // Extract call information
        const { CallSid, From, To, Direction } = callData;
        
        // Create Exotel XML response for call handling
        const xmlResponse = `<?xml version="1.0" encoding="UTF-8"?>
<Response>
    <Say language="en-IN" voice="female">
        Hello! Please leave your message after the beep.
    </Say>
    <Say language="hi-IN" voice="female">
        नमस्ते! कृपया बीप के बाद अपना संदेश छोड़ें।
    </Say>
    <Say language="ml-IN" voice="female">
        ഹലോ! ബീപ്പിന് ശേഷം നിങ്ങളുടെ സന്ദേശം ഇടുക.
    </Say>
    <Record 
        maxLength="120"
        finishOnKey="#"
        recordingStatusCallback="${process.env.BASE_URL}/exotel/recording/complete"
        recordingStatusCallbackMethod="POST"
        transcribe="false"
    />
</Response>`;

        return {
            xml: xmlResponse,
            callInfo: {
                callSid: CallSid,
                from: From,
                to: To,
                direction: Direction
            }
        };
    }

    /**
     * Process completed recording from Exotel
     * @param {Object} recordingData - Recording data from Exotel
     * @returns {Promise<Object>} - Processing result
     */
    async processRecording(recordingData) {
        try {
            console.log('🎵 Exotel recording completed:', recordingData);
            
            const { 
                CallSid, 
                From, 
                To, 
                RecordingUrl,
                Duration,
                RecordingSid
            } = recordingData;

            // Return processed data for further handling
            return {
                CallSid,
                From,
                To,
                RecordingUrl,
                Duration: parseInt(Duration) || 0,
                RecordingSid,
                Provider: 'exotel'
            };

        } catch (error) {
            console.error('❌ Exotel recording processing error:', error);
            throw error;
        }
    }

    /**
     * Get call details from Exotel
     * @param {string} callSid - Call SID
     * @returns {Promise<Object>} - Call details
     */
    async getCallDetails(callSid) {
        try {
            const response = await axios.get(
                `${this.baseUrl}/Calls/${callSid}.json`,
                { auth: this.auth }
            );
            return response.data;
        } catch (error) {
            console.error('❌ Exotel API error:', error.response?.data || error.message);
            throw error;
        }
    }

    /**
     * Send SMS through Exotel (bonus feature)
     * @param {string} to - Recipient phone number
     * @param {string} message - Message content
     * @returns {Promise<Object>} - SMS response
     */
    async sendSMS(to, message) {
        try {
            const response = await axios.post(
                `${this.baseUrl}/Sms/send.json`,
                {
                    From: this.phoneNumber,
                    To: to,
                    Body: message
                },
                { auth: this.auth }
            );
            return response.data;
        } catch (error) {
            console.error('❌ Exotel SMS error:', error.response?.data || error.message);
            throw error;
        }
    }
}

// Initialize Exotel client if credentials are available
let exotelClient = null;
if (process.env.EXOTEL_SID && process.env.EXOTEL_TOKEN) {
    exotelClient = new ExotelClient(
        process.env.EXOTEL_SID,
        process.env.EXOTEL_TOKEN,
        process.env.EXOTEL_PHONE_NUMBER
    );
    console.log('✅ Exotel client initialized');
} else {
    console.log('⚠️ Exotel credentials not configured');
}

module.exports = { ExotelClient, exotelClient };