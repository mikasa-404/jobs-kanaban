# 🚀 Quick Start Guide

## Prerequisites
- Node.js (v16+) installed
- Firebase project with Firestore enabled

## ⚡ 5-Minute Setup

### 1. Install Dependencies
```bash
npm install
```

### 2. Firebase Setup
1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Create a new project or select existing one
3. Enable Firestore Database
4. Go to Project Settings > Service Accounts
5. Click "Generate new private key"
6. Download the JSON file

### 3. Environment Configuration
```bash
cp env.example .env
```

Edit `.env` file with your Firebase credentials from the downloaded JSON:
```env
FIREBASE_PROJECT_ID=your-project-id
FIREBASE_PRIVATE_KEY_ID=your-private-key-id
FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\nYour Private Key Here\n-----END PRIVATE KEY-----\n"
FIREBASE_CLIENT_EMAIL=your-service-account-email@your-project.iam.gserviceaccount.com
FIREBASE_CLIENT_ID=your-client-id
FIREBASE_AUTH_URI=https://accounts.google.com/o/oauth2/auth
FIREBASE_TOKEN_URI=https://oauth2.googleapis.com/token
FIREBASE_AUTH_PROVIDER_X509_CERT_URL=https://www.googleapis.com/oauth2/v1/certs
FIREBASE_CLIENT_X509_CERT_URL=https://www.googleapis.com/robot/v1/metadata/x509/your-service-account-email%40your-project.iam.gserviceaccount.com
```

### 4. Start the Server
```bash
npm run dev
```

### 5. Test the API
```bash
node test-api.js
```

## 🎯 What You'll Get

✅ **Working Kanban Board Backend** with:
- Create, Read, Update, Delete jobs
- Move jobs between status columns
- Board view with grouped jobs
- Sample data for immediate testing
- Full API documentation

✅ **Ready for Frontend Integration** with:
- CORS enabled
- Structured JSON responses
- Error handling
- Input validation

## 🔗 API Endpoints Ready

- `POST /api/jobs` - Create job
- `GET /api/jobs/board/view` - Get board data
- `PATCH /api/jobs/:id/move` - Move job status
- `GET /api/jobs/:id` - Get job details
- `PUT /api/jobs/:id` - Update job
- `DELETE /api/jobs/:id` - Delete job

## 🚨 Troubleshooting

**Firebase Connection Error:**
- Check your `.env` file has correct credentials
- Ensure Firestore is enabled in your Firebase project
- Verify service account has proper permissions

**Port Already in Use:**
- Change PORT in `.env` file
- Or kill process using port 3000

**Validation Errors:**
- Check request body matches required fields
- Ensure status is one of: saved, applied, interviewing, offer, rejected

## 📱 Next Steps

1. **Test the API** with the provided test script
2. **Create your React frontend** to consume these endpoints
3. **Customize the data model** if needed
4. **Add authentication** for multi-user support
5. **Deploy to production** (Heroku, AWS, etc.)

---

**Need Help?** Check the main README.md for detailed documentation!
