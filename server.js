require('dotenv').config();
const express = require('express');
const app = express();

// Middleware
app.use(express.urlencoded({ extended: false }));
app.use(express.json());

// Routes
app.use('/call', require('./routes/call'));           // Twilio (legacy)
app.use('/recording', require('./routes/recording')); // Twilio (legacy)
app.use('/exotel', require('./routes/exotel'));       // Exotel (production)
app.use('/dashboard', require('./routes/dashboard'));

// Serve static files from dashboard
app.use(express.static('dashboard'));

// Health check endpoint
app.get('/health', (req, res) => {
    res.json({ 
        status: 'OK', 
        message: 'AI Call Auto-Answer System is running',
        timestamp: new Date().toISOString(),
        provider: process.env.TELEPHONY_PROVIDER || 'twilio'
    });
});

// Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`);
    console.log(`📱 Health check: http://localhost:${PORT}/health`);
    console.log(`📊 Dashboard: http://localhost:${PORT}/dashboard`);
    console.log(`📞 Telephony Provider: ${process.env.TELEPHONY_PROVIDER || 'Not configured'}`);
    
    if (process.env.TELEPHONY_PROVIDER === 'exotel') {
        console.log(`✅ Exotel routes available at: http://localhost:${PORT}/exotel`);
    }
});