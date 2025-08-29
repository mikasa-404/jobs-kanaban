# Careerflow.ai Kanban Board Backend

A full-stack job tracking Kanban board backend API built with Node.js, Express, and Firebase Firestore. This project implements a job application tracking system similar to Careerflow.ai's Kanban board.

## 🏗️ Project Architecture

### Backend Structure
```
src/
├── config/          # Configuration files (Firebase, environment)
├── controllers/     # Request handlers and business logic
├── middleware/      # Custom middleware (validation, auth)
├── models/          # Data models and database operations
├── routes/          # API route definitions
├── services/        # Business logic services
└── utils/           # Utility functions and helpers
```

### Technology Stack
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: Firebase Firestore (NoSQL)
- **Authentication**: Firebase Auth with JWT tokens
- **Validation**: express-validator
- **Security**: Helmet.js, JWT verification
- **Logging**: Morgan
- **CORS**: Enabled for frontend integration

## 🗄️ Database Schema

### Jobs Collection
```javascript
{
  id: "auto-generated",
  jobTitle: "Software Engineer",
  companyName: "Tech Corp",
  jobUrl: "https://example.com/job",
  description: "Job description...",
  status: "saved" | "applied" | "interviewing" | "offer" | "rejected",
  tags: ["React", "Node.js", "Full-stack"],
  location: "San Francisco, CA",
  dateAdded: "2024-01-01T00:00:00.000Z",
  lastUpdated: "2024-01-01T00:00:00.000Z",
  userId: "user123" // For multi-user support
}
```

### Collections Structure
- **jobs**: Main collection storing all job entries
- **users**: Future expansion for user management
- **boards**: Future expansion for multiple boards per user

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn
- Firebase project with Firestore enabled

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd kanaban
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Setup**
   ```bash
   cp env.example .env
   ```
   
   Fill in your Firebase service account credentials in `.env`:
   ```env
   PORT=3000
   NODE_ENV=development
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

4. **Firebase Setup**
   - Go to [Firebase Console](https://console.firebase.google.com/)
   - Create a new project or use existing one
   - Enable Firestore Database
   - Go to Project Settings > Service Accounts
   - Generate new private key
   - Copy the credentials to your `.env` file

5. **Run the application**
   ```bash
   # Development mode with auto-reload
   npm run dev
   
   # Production mode
   npm start
   ```

## 📡 API Endpoints

### Base URL
```
http://localhost:3000/api
```

### Health Check
```
GET /health
```

### Authentication

All API endpoints require Firebase JWT authentication. Include the token in the Authorization header:

```
Authorization: Bearer YOUR_FIREBASE_ID_TOKEN
```

### Users API

#### Get User Profile
```
GET /api/users/profile
```
**Headers:**
```
Authorization: Bearer YOUR_FIREBASE_ID_TOKEN
```

#### Get User Statistics
```
GET /api/users/stats
```
**Headers:**
```
Authorization: Bearer YOUR_FIREBASE_ID_TOKEN
```

**Response:**
```json
{
  "success": true,
  "data": {
    "totalJobs": 15,
    "saved": 5,
    "applied": 4,
    "interviewing": 3,
    "offer": 2,
    "rejected": 1,
    "recentActivity": [...]
  }
}
```

### Jobs API

#### Create Job
```
POST /api/jobs
```
**Headers:**
```
Authorization: Bearer YOUR_FIREBASE_ID_TOKEN
Content-Type: application/json
```

**Body:**
```json
{
  "jobTitle": "Software Engineer",
  "companyName": "Tech Corp",
  "jobUrl": "https://example.com/job",
  "description": "Job description...",
  "status": "saved",
  "tags": ["React", "Node.js"],
  "location": "San Francisco, CA"
}
```
**Note:** `userId` is automatically set from the authenticated user's UID

#### Get Job by ID
```
GET /api/jobs/:jobId
```

#### Get All Jobs for Board View
```
GET /api/jobs/board/view
```
**Headers:**
```
Authorization: Bearer YOUR_FIREBASE_ID_TOKEN
```

**Response:**
```json
{
  "success": true,
  "data": {
    "saved": [...],
    "applied": [...],
    "interviewing": [...],
    "offer": [...],
    "rejected": [...]
  },
  "totalJobs": 10
}
```
**Note:** Returns only jobs belonging to the authenticated user

#### Update Job
```
PUT /api/jobs/:jobId
```

#### Move Job Status
```
PATCH /api/jobs/:jobId/move
```
**Body:**
```json
{
  "status": "applied"
}
```

#### Delete Job
```
DELETE /api/jobs/:jobId
```

#### Get Jobs by Status
```
GET /api/jobs/status/:status
```
**Headers:**
```
Authorization: Bearer YOUR_FIREBASE_ID_TOKEN
```

## 🔧 Development

### Scripts
- `npm run dev` - Start development server with nodemon
- `npm start` - Start production server
- `npm test` - Run tests (when implemented)

### Code Structure
- **Controllers**: Handle HTTP requests and responses
- **Models**: Define data structure and database operations
- **Routes**: Define API endpoints and HTTP methods
- **Middleware**: Handle validation, authentication, and other cross-cutting concerns
- **Services**: Business logic layer (future expansion)

## 🚀 Features Implemented

### ✅ Mandatory Requirements
- [x] Create Job API with all required fields
- [x] Board View API returning jobs grouped by status
- [x] Move Job API for drag & drop functionality
- [x] Data persistence with Firebase Firestore
- [x] RESTful API design with proper HTTP methods
- [x] Input validation and error handling

### 🔄 Future Enhancements
- [ ] User authentication and authorization
- [ ] Real-time updates with Firebase listeners
- [ ] File upload for resumes and documents
- [ ] Email notifications
- [ ] Advanced filtering and search
- [ ] Analytics and reporting
- [ ] Multi-board support

## 🧪 Testing

Testing framework setup is prepared for future implementation:
- Unit tests for models and controllers
- Integration tests for API endpoints
- End-to-end testing for complete workflows

## 📱 Frontend Integration

This backend is designed to work seamlessly with React frontend applications. The API responses are structured to support:
- Real-time Kanban board updates
- Drag and drop job movement
- Job detail views and editing
- Responsive design across devices

## 🔒 Security Features

- **Firebase JWT Authentication** - Secure user login and session management
- **User Data Isolation** - Each user can only access their own data
- **Ownership Verification** - Users can only modify/delete their own jobs
- **Input validation and sanitization** - Prevents malicious input
- **Security headers with Helmet.js** - Protects against common attacks
- **CORS configuration** - Controlled cross-origin access
- **Rate limiting ready** - Can be added for additional security
- **Environment variable protection** - Secure credential management

## 📊 Performance Considerations

- Efficient Firestore queries with proper indexing
- Pagination support for large datasets
- Caching layer ready for implementation
- Optimized database schema for scaling

## 🚀 Deployment

### Environment Variables
Ensure all required environment variables are set in production:
- Firebase credentials
- Port configuration
- Environment-specific settings

### Build Process
```bash
npm install --production
npm start
```

### Docker Support (Future)
- Dockerfile for containerization
- Docker Compose for local development
- Kubernetes deployment manifests

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is created for Careerflow.ai interview assignment.

## 🆘 Support

For questions or issues:
- Check the API documentation
- Review error logs
- Ensure Firebase configuration is correct
- Verify environment variables are set

---

**Note**: This is a proof-of-concept implementation that can be extended to production use with additional features like authentication, rate limiting, and comprehensive testing.
