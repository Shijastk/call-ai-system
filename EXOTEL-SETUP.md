# 📞 Exotel Integration Guide

## 🎯 Why Exotel for Indian Customers?

**Solves the ISD Problem:**
- Customers call at **local Indian rates**
- **No ISD recharge required**
- **Better accessibility** for local customers
- **Native Indian number** support

## 🚀 Quick Setup

### 1. **Sign Up for Exotel**
- Visit [exotel.com](https://exotel.com)
- Create a free account
- Get your **SID** and **Token**

### 2. **Get Indian Phone Number**
- Buy an Indian number through Exotel
- Or use your existing number **8943435546** with Exotel integration

### 3. **Update Your Configuration**

Edit your `.env` file:
```env
# Exotel Configuration (Primary)
EXOTEL_SID=your_actual_exotel_sid
EXOTEL_TOKEN=your_actual_exotel_token
EXOTEL_PHONE_NUMBER=+918943435546

# Telephony Provider
TELEPHONY_PROVIDER=exotel
```

### 4. **Configure Exotel Webhooks**

In your Exotel Dashboard:
1. Go to **Numbers** → Select your number
2. Set **Voice Call Webhook** to:
   ```
   http://your-domain.com/exotel/incoming
   ```
3. Set **Recording Webhook** to:
   ```
   http://your-domain.com/exotel/recording/complete
   ```

### 5. **For Local Testing**

Use **ngrok** for local development:
```bash
ngrok http 3000
```
Then use the ngrok URL in Exotel webhooks.

## 📱 How It Works

### **Complete Flow:**
```
Customer calls +91 8943435546
↓
Exotel routes to your system
↓
Your server responds with auto-answer
↓
Call gets recorded
↓
Recording sent to Deepgram for transcription
↓
Data saved to Supabase database
↓
View in your dashboard
```

## 🛠️ API Endpoints

### **Exotel Routes:**
- `POST /exotel/incoming` - Handle incoming calls
- `POST /exotel/recording/complete` - Process completed recordings
- `POST /exotel/status` - Call status updates
- `GET /exotel/test` - Test Exotel connection

### **Dashboard:**
- `GET /dashboard` - Web interface
- `GET /dashboard/api/calls` - Call data API
- `GET /dashboard/api/stats` - Statistics API

## 💰 Cost Comparison

### **Exotel vs Twilio for Indian Customers:**

| Feature | Exotel | Twilio |
|---------|--------|--------|
| Customer Call Cost | Local rates (₹1-3/min) | ISD rates (₹5-15/min) |
| Setup Complexity | India-focused | Global |
| Local Support | Excellent | Limited |
| Number Availability | Indian numbers | Limited availability |

### **Your Costs:**
- **Exotel**: ₹500-2000/month for business plan
- **Your server**: Free (current setup)
- **Deepgram**: Free tier (600 minutes/month)

## 🎯 Key Benefits

✅ **Local Customers**: Call at normal rates  
✅ **Better Accessibility**: No special setup required  
✅ **Indian Support**: Native customer service  
✅ **Multi-language**: Support for Hindi, Malayalam, English  
✅ **SMS Integration**: Bonus feature included  
✅ **Same Features**: All your AI transcription features work  

## 🔧 Troubleshooting

### **Common Issues:**

1. **Webhook not working**
   - Check ngrok URL is active
   - Verify Exotel webhook configuration
   - Check server logs

2. **Recording not processed**
   - Verify recording webhook URL
   - Check Deepgram API key
   - Review server logs

3. **Database errors**
   - Ensure Supabase table exists
   - Check connection credentials
   - Verify RLS policies

## 📋 Migration from Twilio

If you were using Twilio:
1. **Keep existing code** (routes/call.js still works)
2. **Add Exotel configuration** alongside
3. **Update environment variables**
4. **Configure Exotel webhooks**
5. **Test with Exotel number**

## 🚀 Ready to Go!

Your system now supports both:
- **Twilio** (international numbers, ISD calls)
- **Exotel** (Indian numbers, local calls)

Just update your `.env` with Exotel credentials and configure the webhooks!

---
*Built for Indian customers with local accessibility in mind*