require('dotenv').config();
const twilio = require('twilio');

console.log('Testing Twilio connection...');

// Initialize Twilio client
const client = twilio(
    process.env.TWILIO_ACCOUNT_SID,
    process.env.TWILIO_AUTH_TOKEN
);

async function testTwilio() {
    try {
        // Test 1: Get account information
        console.log('1. Getting account information...');
        const account = await client.api.accounts(process.env.TWILIO_ACCOUNT_SID).fetch();
        console.log('✅ Account verified:', account.friendlyName);
        
        // Test 2: List available phone numbers
        console.log('\n2. Checking available phone numbers...');
        const numbers = await client.incomingPhoneNumbers.list({limit: 5});
        console.log(`✅ Found ${numbers.length} phone numbers:`);
        numbers.forEach(num => {
            console.log(`   - ${num.phoneNumber} (${num.friendlyName || 'No name'})`);
        });
        
        if (numbers.length === 0) {
            console.log('\n💡 No phone numbers found. You need to:');
            console.log('   1. Buy a phone number in Twilio Console');
            console.log('   2. Or use test number: +15005550006');
        }
        
        // Test 3: Test the webhook URL
        console.log('\n3. Testing webhook setup...');
        console.log('Your webhook URL should be: http://your-domain.com/call/incoming');
        console.log('For local testing, use ngrok: ngrok http 3000');
        
    } catch (error) {
        console.error('❌ Twilio connection failed:', error.message);
        console.log('\n🔧 Troubleshooting:');
        console.log('- Check if Account SID starts with "AC"');
        console.log('- Verify Auth Token is correct');
        console.log('- Make sure you have internet connection');
    }
}

testTwilio();