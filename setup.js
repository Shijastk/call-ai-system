const { createRecordingsBucket } = require('./services/storage');

async function setup() {
    console.log('🔧 Setting up AI Call Auto-Answer System...');
    
    try {
        // Create recordings bucket in Supabase
        console.log('Creating recordings storage bucket...');
        await createRecordingsBucket();
        
        console.log('✅ Setup completed successfully!');
        console.log('\n📋 Next steps:');
        console.log('1. Update your .env file with actual credentials');
        console.log('2. Create the database table in Supabase (see SQL below)');
        console.log('3. Configure Twilio webhook to point to your server');
        console.log('4. Run: npm run dev');
        
    } catch (error) {
        console.error('❌ Setup failed:', error.message);
        process.exit(1);
    }
}

// Run setup if this file is executed directly
if (require.main === module) {
    setup();
}

module.exports = { setup };