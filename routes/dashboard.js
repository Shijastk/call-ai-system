const express = require('express');
const router = express.Router();
const { getAllCalls } = require('../services/database');

// Serve dashboard HTML
router.get('/', (req, res) => {
    res.sendFile('index.html', { root: './dashboard' });
});

// API endpoint to get all calls
router.get('/api/calls', async (req, res) => {
    try {
        const calls = await getAllCalls();
        res.json({
            success: true,
            data: calls,
            count: calls.length
        });
    } catch (error) {
        console.error('Dashboard API error:', error);
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
});

// API endpoint to get call statistics
router.get('/api/stats', async (req, res) => {
    try {
        const calls = await getAllCalls();
        
        const stats = {
            totalCalls: calls.length,
            todayCalls: calls.filter(call => {
                const callDate = new Date(call.created_at);
                const today = new Date();
                return callDate.toDateString() === today.toDateString();
            }).length,
            thisWeekCalls: calls.filter(call => {
                const callDate = new Date(call.created_at);
                const oneWeekAgo = new Date();
                oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);
                return callDate >= oneWeekAgo;
            }).length,
            averageDuration: calls.length > 0 
                ? Math.round(calls.reduce((sum, call) => sum + (call.duration_seconds || 0), 0) / calls.length)
                : 0
        };

        res.json({
            success: true,
            data: stats
        });
    } catch (error) {
        console.error('Stats API error:', error);
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
});

module.exports = router;