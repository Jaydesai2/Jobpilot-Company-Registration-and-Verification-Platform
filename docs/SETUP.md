# Setup Instructions

## Quick Start Guide

Follow these steps to get the Company Registration & Verification Module running on your local machine.

### 1. Prerequisites

Ensure you have the following installed:
- **Node.js 20 LTS** - [Download here](https://nodejs.org/)
- **PostgreSQL 15** - [Download here](https://www.postgresql.org/download/)
- **Docker** (optional) - [Download here](https://www.docker.com/)
- **Git** - [Download here](https://git-scm.com/)

### 2. Clone and Setup

```bash
# Clone the repository
git clone <repository-url>
cd company-registration-module

# Install frontend dependencies
cd client
npm install

# Install backend dependencies
cd ../server
npm install
```

### 3. Environment Configuration

#### Frontend Environment
```bash
# Copy environment template
cp client/env.example client/.env

# Edit client/.env with your values
VITE_FIREBASE_API_KEY=your_firebase_api_key 
VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
VITE_CLOUDINARY_UPLOAD_PRESET=your_upload_preset
VITE_API_BASE_URL=http://localhost:3001
```

#### Backend Environment
```bash
# Copy environment template
cp server/env.example server/.env

# Edit server/.env with your values
NODE_ENV=development
PORT=3001
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/bluestock
FIREBASE_PROJECT_ID=your_project_id
FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n"
FIREBASE_CLIENT_EMAIL=firebase-adminsdk-xxx@your_project.iam.gserviceaccount.com
JWT_SECRET=your_super_secret_jwt_key_here
CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret
```

### 4. Database Setup

#### Option A: Using Docker (Recommended)
```bash
# Start PostgreSQL container
docker-compose up -d postgres

# Wait for database to be ready
sleep 10
```

#### Option B: Local PostgreSQL
```bash
# Create database
createdb bluestock

# Run migrations
cd server
npm run migrate
```

### 5. Start Development Servers

#### Terminal 1 - Backend
```bash
cd server
npm run dev
```

#### Terminal 2 - Frontend
```bash
cd client
npm run dev
```

### 6. Access the Application

- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:3001
- **Health Check**: http://localhost:3001/health

---

## Firebase Setup

### 1. Create Firebase Project
1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click "Create a project"
3. Follow the setup wizard

### 2. Enable Authentication
1. In Firebase Console, go to "Authentication"
2. Click "Get started"
3. Go to "Sign-in method" tab
4. Enable "Email/Password" provider
5. Enable "Phone" provider for SMS OTP

### 3. Get Firebase Config
1. Go to "Project settings" (gear icon)
2. Scroll down to "Your apps"
3. Click "Add app" → Web app
4. Copy the config object

### 4. Generate Service Account Key
1. Go to "Project settings" → "Service accounts"
2. Click "Generate new private key"
3. Download the JSON file
4. Use the values in your backend `.env` file

---

## Cloudinary Setup

### 1. Create Cloudinary Account
1. Go to [Cloudinary](https://cloudinary.com/)
2. Sign up for a free account
3. Go to Dashboard

### 2. Get Credentials
1. Copy your Cloud Name, API Key, and API Secret
2. Add them to your environment variables

### 3. Create Upload Preset
1. Go to "Settings" → "Upload"
2. Scroll down to "Upload presets"
3. Click "Add upload preset"
4. Set name and configure as needed
5. Copy the preset name to your frontend `.env`

---

## Testing

### Frontend Tests
```bash
cd client
npm test
npm run test:ui
```

### Backend Tests
```bash
cd server
npm test
npm run test:watch
```

### Manual Testing
1. Register a new company account
2. Complete the multi-step registration
3. Upload documents
4. Verify the verification process
5. Test profile management

---

## Troubleshooting

### Common Issues

#### Database Connection Error
```bash
# Check if PostgreSQL is running
pg_isready

# Check database exists
psql -l | grep bluestock

# Recreate database
dropdb bluestock
createdb bluestock
```

#### Port Already in Use
```bash
# Find process using port
lsof -i :3001
lsof -i :5173

# Kill process
kill -9 <PID>
```

#### Firebase Authentication Error
- Verify Firebase config in `.env`
- Check Firebase project settings
- Ensure Authentication is enabled

#### Cloudinary Upload Error
- Verify Cloudinary credentials
- Check upload preset configuration
- Ensure file size limits are correct

### Logs
- **Backend logs**: Check console output or `logs/` directory
- **Frontend logs**: Check browser console
- **Database logs**: Check PostgreSQL logs

---

## Production Deployment

### Environment Variables
Ensure all production environment variables are set:
- Use strong JWT secrets
- Set proper CORS origins
- Configure production database URLs
- Set up proper logging levels

### Security Checklist
- [ ] Enable HTTPS
- [ ] Set up proper CORS
- [ ] Configure rate limiting
- [ ] Set up monitoring
- [ ] Enable security headers
- [ ] Set up backup strategies

### Performance Optimization
- [ ] Enable compression
- [ ] Set up CDN
- [ ] Configure caching
- [ ] Optimize database queries
- [ ] Set up load balancing

---

## Support

If you encounter issues:
1. Check the troubleshooting section above
2. Review the logs for error messages
3. Check the API documentation
4. Contact support: support@bluestock.com

---

## Next Steps

After successful setup:
1. Review the API documentation
2. Explore the codebase structure
3. Run the test suite
4. Set up your development workflow
5. Start building features!

Happy coding! 🚀
