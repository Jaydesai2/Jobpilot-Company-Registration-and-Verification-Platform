# Company Registration & Verification Module

## Project Overview

The Company Registration & Verification Module is a comprehensive web application designed to enable companies to register, log in, and manage their profiles through a secure, scalable, and responsive interface. The module includes a multi-step registration form displayed in the dashboard post-registration, with profile details editable in the settings section.

## Key Features

### 🔐 Authentication & Security
- **Firebase Authentication**: Email/password and SMS OTP verification
- **JWT Session Management**: Secure token-based authentication
- **Role-based Access Control**: Admin, verifier, and super admin roles
- **Rate Limiting**: Protection against brute force attacks
- **Input Validation**: Comprehensive server-side validation

### 🏢 Company Management
- **Multi-step Registration**: Guided company registration process
- **Profile Management**: Comprehensive company profile editing
- **Document Upload**: Secure document storage with Cloudinary
- **Address Management**: Multiple address types (headquarters, branch, etc.)
- **Contact Management**: Primary, technical, billing, and legal contacts

### 📊 Verification System
- **Document Verification**: Upload and verify business documents
- **Status Tracking**: Real-time verification status updates
- **Progress Monitoring**: Visual verification progress indicators
- **Admin Dashboard**: Administrative verification management

### 🎨 User Experience
- **Responsive Design**: Mobile-first responsive UI
- **Modern Interface**: Clean, professional design with Tailwind CSS
- **Real-time Notifications**: Toast notifications for user feedback
- **Loading States**: Proper loading indicators throughout the app

## Technology Stack

### Frontend
- **React 19**: Latest React with modern features
- **TypeScript**: Type-safe development
- **Vite**: Fast build tool and development server
- **Redux Toolkit**: State management
- **React Router**: Client-side routing
- **Tailwind CSS**: Utility-first CSS framework
- **Firebase**: Authentication and real-time features
- **Cloudinary**: Image and document storage
- **React Hook Form**: Form handling and validation
- **Lucide React**: Modern icon library

### Backend
- **Node.js 20 LTS**: JavaScript runtime
- **Express.js**: Web application framework
- **PostgreSQL 15**: Relational database
- **Firebase Admin SDK**: Server-side Firebase integration
- **JWT**: JSON Web Token authentication
- **Cloudinary SDK**: Server-side file management
- **Winston**: Logging framework
- **Helmet**: Security middleware
- **Rate Limiting**: Request throttling

### Development Tools
- **ESLint**: Code linting
- **Prettier**: Code formatting
- **Vitest**: Testing framework
- **Testing Library**: Component testing
- **Docker**: Containerization
- **Docker Compose**: Multi-container orchestration

## Project Structure

```
├── client/                     # React frontend
│   ├── src/
│   │   ├── components/         # Reusable UI components
│   │   │   ├── Layout.tsx      # Main layout component
│   │   │   └── ProtectedRoute.tsx
│   │   ├── pages/              # Page components
│   │   │   ├── LandingPage.tsx
│   │   │   ├── LoginPage.tsx
│   │   │   ├── RegisterPage.tsx
│   │   │   ├── DashboardPage.tsx
│   │   │   ├── ProfilePage.tsx
│   │   │   └── SettingsPage.tsx
│   │   ├── slices/             # Redux slices
│   │   │   ├── authSlice.ts
│   │   │   └── companySlice.ts
│   │   ├── services/           # API services
│   │   │   ├── firebase.ts
│   │   │   └── cloudinary.ts
│   │   ├── utils/              # Utility functions
│   │   ├── hooks/              # Custom React hooks
│   │   ├── App.tsx
│   │   ├── main.tsx
│   │   ├── store.ts
│   │   └── index.css
│   ├── public/                 # Static assets
│   ├── package.json
│   ├── tailwind.config.js
│   ├── vite.config.ts
│   └── tsconfig.json
├── server/                     # Node.js backend
│   ├── src/
│   │   ├── controllers/        # Route controllers
│   │   ├── middleware/         # Express middleware
│   │   │   ├── auth.js
│   │   │   └── errorHandler.js
│   │   ├── models/             # Database models
│   │   ├── routes/             # API routes
│   │   │   ├── authRoutes.js
│   │   │   ├── companyRoutes.js
│   │   │   └── uploadRoutes.js
│   │   ├── services/           # Business logic
│   │   ├── utils/              # Utility functions
│   │   │   └── logger.js
│   │   ├── tests/              # Backend tests
│   │   └── server.js
│   ├── package.json
│   └── env.example
├── sql/                        # Database migrations
│   └── 001_init.sql
├── docs/                       # Documentation
├── docker-compose.yml
└── README.md
```

## Database Schema

### Core Tables
- **companies**: Main company information
- **company_addresses**: Company address details
- **company_contacts**: Contact information
- **company_documents**: Document storage and verification
- **company_verification_logs**: Audit trail for verification actions
- **user_sessions**: JWT session management
- **admin_users**: Administrative user management

### Key Features
- **UUID Primary Keys**: Secure, non-sequential identifiers
- **Audit Trails**: Created/updated timestamps on all tables
- **Foreign Key Constraints**: Data integrity enforcement
- **Indexes**: Optimized query performance
- **Views**: Simplified data access patterns
- **Functions**: Business logic encapsulation

## API Endpoints

### Authentication
- `POST /api/auth/register` - Company registration
- `POST /api/auth/login` - User login
- `POST /api/auth/logout` - User logout
- `POST /api/auth/verify-otp` - SMS OTP verification
- `POST /api/auth/resend-otp` - Resend OTP

### Company Management
- `GET /api/company/profile` - Get company profile
- `PUT /api/company/profile` - Update company profile
- `POST /api/company/addresses` - Add company address
- `POST /api/company/contacts` - Add company contact
- `GET /api/company/documents` - Get company documents
- `GET /api/company/verification-progress` - Get verification progress

### File Upload
- `POST /api/upload/logo` - Upload company logo
- `POST /api/upload/document` - Upload document
- `DELETE /api/upload/document/:id` - Delete document
- `GET /api/upload/presets` - Get upload configuration

## Getting Started

### Prerequisites
- Node.js 20 LTS
- PostgreSQL 15
- Firebase project with Authentication enabled
- Cloudinary account

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd company-registration-module
   ```

2. **Install dependencies**
   ```bash
   # Frontend
   cd client
   npm install
   
   # Backend
   cd ../server
   npm install
   ```

3. **Set up environment variables**
   ```bash
   # Copy environment files
   cp client/env.example client/.env
   cp server/env.example server/.env
   
   # Edit the .env files with your actual values
   ```

4. **Start the database**
   ```bash
   docker-compose up -d postgres
   ```

5. **Run database migrations**
   ```bash
   cd server
   npm run migrate
   ```

6. **Start development servers**
   ```bash
   # Backend (Terminal 1)
   cd server
   npm run dev
   
   # Frontend (Terminal 2)
   cd client
   npm run dev
   ```

### Environment Variables

#### Frontend (.env)
```env
VITE_FIREBASE_API_KEY=your_firebase_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
VITE_CLOUDINARY_UPLOAD_PRESET=your_upload_preset
VITE_API_BASE_URL=http://localhost:3001
```

#### Backend (.env)
```env
NODE_ENV=development
PORT=3001
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/bluestock
FIREBASE_PROJECT_ID=your_project_id
FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n"
FIREBASE_CLIENT_EMAIL=firebase-adminsdk-xxx@your_project.iam.gserviceaccount.com
JWT_SECRET=your_super_secret_jwt_key
CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret
```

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

## Deployment

### Docker Deployment
```bash
# Build and start all services
docker-compose up -d

# View logs
docker-compose logs -f

# Stop services
docker-compose down
```

### Production Considerations
- Set up proper environment variables
- Configure SSL certificates
- Set up monitoring and logging
- Implement backup strategies
- Configure CDN for static assets
- Set up CI/CD pipeline

## Security Features

- **Authentication**: Firebase-based authentication with JWT
- **Authorization**: Role-based access control
- **Input Validation**: Server-side validation for all inputs
- **Rate Limiting**: Protection against abuse
- **CORS**: Configured cross-origin resource sharing
- **Helmet**: Security headers middleware
- **SQL Injection Prevention**: Parameterized queries
- **File Upload Security**: Type and size validation

## Performance Optimizations

- **Database Indexing**: Optimized query performance
- **Image Optimization**: Cloudinary transformations
- **Code Splitting**: Lazy loading of components
- **Caching**: Appropriate caching strategies
- **Compression**: Gzip compression middleware
- **CDN**: Content delivery network integration

## Monitoring & Logging

- **Winston Logger**: Structured logging
- **Error Tracking**: Comprehensive error handling
- **Performance Monitoring**: Request timing and metrics
- **Health Checks**: Application health endpoints

## Contributing

1. Follow the existing code style
2. Write tests for new features
3. Update documentation as needed
4. Ensure all tests pass before submitting
5. Follow semantic versioning for releases

## License

This project is confidential and proprietary to Bluestock Fintech. All rights reserved.

## Support

For technical support or questions, please contact:
- Email: support@bluestock.com
- Documentation: [Link to documentation]
- Issues: [Link to issue tracker]

---

**Note**: This is a confidential project developed for Bluestock Fintech. Please ensure all team members have signed the appropriate NDAs before accessing the codebase.
