# API Documentation

## Company Registration & Verification Module API

This document provides comprehensive API documentation for the Company Registration & Verification Module.

## Base URL
```
Development: http://localhost:3001
Production: https://api.bluestock.com
```

## Authentication

All protected endpoints require a JWT token in the Authorization header:
```
Authorization: Bearer <jwt_token>
```

## Response Format

All API responses follow this format:
```json
{
  "message": "Success message",
  "data": { ... },
  "error": "Error message (if applicable)"
}
```

## Error Codes

| Code | Description |
|------|-------------|
| 400 | Bad Request - Invalid input data |
| 401 | Unauthorized - Invalid or missing token |
| 403 | Forbidden - Insufficient permissions |
| 404 | Not Found - Resource not found |
| 409 | Conflict - Resource already exists |
| 429 | Too Many Requests - Rate limit exceeded |
| 500 | Internal Server Error - Server error |

---

## Authentication Endpoints

### Register Company
Register a new company account.

**POST** `/api/auth/register`

**Request Body:**
```json
{
  "email": "company@example.com",
  "password": "securePassword123",
  "companyName": "Acme Corporation",
  "companyType": "Corporation",
  "industry": "Technology",
  "companySize": "51-200",
  "foundedYear": 2015,
  "website": "https://www.acme.com",
  "description": "Leading technology company..."
}
```

**Response:**
```json
{
  "message": "Company registered successfully",
  "company": {
    "id": "uuid",
    "companyName": "Acme Corporation",
    "status": "pending"
  },
  "token": "jwt_token"
}
```

### Login
Authenticate company user.

**POST** `/api/auth/login`

**Request Body:**
```json
{
  "email": "company@example.com",
  "password": "securePassword123"
}
```

**Response:**
```json
{
  "message": "Login successful",
  "company": {
    "id": "uuid",
    "companyName": "Acme Corporation",
    "status": "verified",
    "verificationLevel": 3
  },
  "token": "jwt_token"
}
```

### Logout
Logout current user and invalidate session.

**POST** `/api/auth/logout`

**Headers:**
```
Authorization: Bearer <jwt_token>
```

**Response:**
```json
{
  "message": "Logout successful"
}
```

### Verify OTP
Verify SMS OTP for phone number verification.

**POST** `/api/auth/verify-otp`

**Request Body:**
```json
{
  "phoneNumber": "+1234567890",
  "otp": "123456"
}
```

**Response:**
```json
{
  "message": "OTP verified successfully",
  "verified": true
}
```

### Resend OTP
Resend OTP to phone number.

**POST** `/api/auth/resend-otp`

**Request Body:**
```json
{
  "phoneNumber": "+1234567890"
}
```

**Response:**
```json
{
  "message": "OTP sent successfully"
}
```

---

## Company Management Endpoints

### Get Company Profile
Retrieve complete company profile information.

**GET** `/api/company/profile`

**Headers:**
```
Authorization: Bearer <jwt_token>
```

**Response:**
```json
{
  "company": {
    "id": "uuid",
    "firebase_uid": "email",
    "company_name": "Acme Corporation",
    "company_type": "Corporation",
    "registration_number": "REG-2024-001234",
    "tax_id": "TAX-123456789",
    "industry": "Technology",
    "company_size": "51-200",
    "founded_year": 2015,
    "website": "https://www.acme.com",
    "description": "Leading technology company...",
    "logo_url": "https://cloudinary.com/logo.jpg",
    "status": "verified",
    "verification_level": 3,
    "created_at": "2024-01-01T00:00:00Z",
    "updated_at": "2024-01-01T00:00:00Z"
  },
  "addresses": [
    {
      "id": "uuid",
      "company_id": "uuid",
      "address_type": "headquarters",
      "street_address": "123 Business Street",
      "city": "San Francisco",
      "state": "CA",
      "postal_code": "94105",
      "country": "United States",
      "is_primary": true
    }
  ],
  "contacts": [
    {
      "id": "uuid",
      "company_id": "uuid",
      "contact_type": "primary",
      "first_name": "John",
      "last_name": "Doe",
      "email": "john@acme.com",
      "phone": "+1234567890",
      "position": "CEO",
      "is_primary": true
    }
  ],
  "documents": [
    {
      "id": "uuid",
      "company_id": "uuid",
      "document_type": "business_license",
      "document_name": "business_license.pdf",
      "document_url": "https://cloudinary.com/doc.pdf",
      "file_size": 1024000,
      "mime_type": "application/pdf",
      "verification_status": "verified",
      "upload_date": "2024-01-01T00:00:00Z"
    }
  ]
}
```

### Update Company Profile
Update company profile information.

**PUT** `/api/company/profile`

**Headers:**
```
Authorization: Bearer <jwt_token>
Content-Type: application/json
```

**Request Body:**
```json
{
  "companyName": "Acme Corporation Ltd",
  "companyType": "Corporation",
  "industry": "Technology",
  "companySize": "201-500",
  "foundedYear": 2015,
  "website": "https://www.acme.com",
  "description": "Updated description..."
}
```

**Response:**
```json
{
  "message": "Profile updated successfully",
  "company": {
    "id": "uuid",
    "company_name": "Acme Corporation Ltd",
    "company_type": "Corporation",
    "industry": "Technology",
    "company_size": "201-500",
    "founded_year": 2015,
    "website": "https://www.acme.com",
    "description": "Updated description...",
    "updated_at": "2024-01-01T00:00:00Z"
  }
}
```

### Add Company Address
Add a new address to the company profile.

**POST** `/api/company/addresses`

**Headers:**
```
Authorization: Bearer <jwt_token>
Content-Type: application/json
```

**Request Body:**
```json
{
  "addressType": "headquarters",
  "streetAddress": "123 Business Street",
  "city": "San Francisco",
  "state": "CA",
  "postalCode": "94105",
  "country": "United States",
  "isPrimary": true
}
```

**Response:**
```json
{
  "message": "Address added successfully",
  "address": {
    "id": "uuid",
    "company_id": "uuid",
    "address_type": "headquarters",
    "street_address": "123 Business Street",
    "city": "San Francisco",
    "state": "CA",
    "postal_code": "94105",
    "country": "United States",
    "is_primary": true,
    "created_at": "2024-01-01T00:00:00Z"
  }
}
```

### Add Company Contact
Add a new contact to the company profile.

**POST** `/api/company/contacts`

**Headers:**
```
Authorization: Bearer <jwt_token>
Content-Type: application/json
```

**Request Body:**
```json
{
  "contactType": "primary",
  "firstName": "John",
  "lastName": "Doe",
  "email": "john@acme.com",
  "phone": "+1234567890",
  "position": "CEO",
  "isPrimary": true
}
```

**Response:**
```json
{
  "message": "Contact added successfully",
  "contact": {
    "id": "uuid",
    "company_id": "uuid",
    "contact_type": "primary",
    "first_name": "John",
    "last_name": "Doe",
    "email": "john@acme.com",
    "phone": "+1234567890",
    "position": "CEO",
    "is_primary": true,
    "created_at": "2024-01-01T00:00:00Z"
  }
}
```

### Get Company Documents
Retrieve all documents for the company.

**GET** `/api/company/documents`

**Headers:**
```
Authorization: Bearer <jwt_token>
```

**Response:**
```json
{
  "documents": [
    {
      "id": "uuid",
      "company_id": "uuid",
      "document_type": "business_license",
      "document_name": "business_license.pdf",
      "document_url": "https://cloudinary.com/doc.pdf",
      "file_size": 1024000,
      "mime_type": "application/pdf",
      "verification_status": "verified",
      "verified_by": "admin_uuid",
      "verified_at": "2024-01-01T00:00:00Z",
      "upload_date": "2024-01-01T00:00:00Z"
    }
  ]
}
```

### Get Verification Progress
Get verification progress statistics.

**GET** `/api/company/verification-progress`

**Headers:**
```
Authorization: Bearer <jwt_token>
```

**Response:**
```json
{
  "progress": {
    "total_documents": 10,
    "verified_documents": 8,
    "pending_documents": 2,
    "rejected_documents": 0,
    "verification_percentage": 80.00
  }
}
```

---

## File Upload Endpoints

### Upload Company Logo
Upload company logo image.

**POST** `/api/upload/logo`

**Headers:**
```
Authorization: Bearer <jwt_token>
Content-Type: multipart/form-data
```

**Request Body:**
```
logo: <file> (image file, max 10MB)
```

**Response:**
```json
{
  "message": "Logo uploaded successfully",
  "logo_url": "https://cloudinary.com/logo.jpg"
}
```

### Upload Document
Upload company document.

**POST** `/api/upload/document`

**Headers:**
```
Authorization: Bearer <jwt_token>
Content-Type: multipart/form-data
```

**Request Body:**
```
document: <file> (PDF or image file, max 10MB)
documentType: "business_license" (string)
```

**Response:**
```json
{
  "message": "Document uploaded successfully",
  "document": {
    "id": "uuid",
    "company_id": "uuid",
    "document_type": "business_license",
    "document_name": "business_license.pdf",
    "document_url": "https://cloudinary.com/doc.pdf",
    "file_size": 1024000,
    "mime_type": "application/pdf",
    "verification_status": "pending",
    "upload_date": "2024-01-01T00:00:00Z"
  }
}
```

### Delete Document
Delete a company document.

**DELETE** `/api/upload/document/:documentId`

**Headers:**
```
Authorization: Bearer <jwt_token>
```

**Response:**
```json
{
  "message": "Document deleted successfully"
}
```

### Get Upload Configuration
Get upload configuration for frontend.

**GET** `/api/upload/presets`

**Response:**
```json
{
  "cloudName": "your_cloudinary_cloud_name",
  "uploadPreset": "your_upload_preset",
  "maxFileSize": 10485760,
  "allowedTypes": [
    "image/jpeg",
    "image/png",
    "image/gif",
    "application/pdf"
  ]
}
```

---

## Utility Endpoints

### Health Check
Check API health status.

**GET** `/health`

**Response:**
```json
{
  "status": "OK",
  "timestamp": "2024-01-01T00:00:00Z",
  "uptime": 3600,
  "environment": "development"
}
```

---

## Data Models

### Company
```typescript
interface Company {
  id: string;
  firebase_uid: string;
  company_name: string;
  company_type: string;
  registration_number?: string;
  tax_id?: string;
  industry: string;
  company_size: string;
  founded_year?: number;
  website?: string;
  description?: string;
  logo_url?: string;
  status: 'pending' | 'verified' | 'rejected' | 'suspended';
  verification_level: number;
  created_at: string;
  updated_at: string;
}
```

### Company Address
```typescript
interface CompanyAddress {
  id: string;
  company_id: string;
  address_type: 'headquarters' | 'branch' | 'mailing' | 'billing';
  street_address: string;
  city: string;
  state: string;
  postal_code: string;
  country: string;
  is_primary: boolean;
  created_at: string;
  updated_at: string;
}
```

### Company Contact
```typescript
interface CompanyContact {
  id: string;
  company_id: string;
  contact_type: 'primary' | 'technical' | 'billing' | 'legal';
  first_name: string;
  last_name: string;
  email: string;
  phone?: string;
  position?: string;
  is_primary: boolean;
  created_at: string;
  updated_at: string;
}
```

### Company Document
```typescript
interface CompanyDocument {
  id: string;
  company_id: string;
  document_type: string;
  document_name: string;
  document_url: string;
  file_size?: number;
  mime_type?: string;
  upload_date: string;
  verification_status: 'pending' | 'verified' | 'rejected';
  verified_by?: string;
  verified_at?: string;
  rejection_reason?: string;
  created_at: string;
  updated_at: string;
}
```

---

## Rate Limiting

The API implements rate limiting to prevent abuse:

- **Window**: 15 minutes
- **Limit**: 100 requests per IP
- **Headers**: Rate limit information is included in response headers

```
X-RateLimit-Limit: 100
X-RateLimit-Remaining: 95
X-RateLimit-Reset: 1640995200
```

---

## Webhooks (Future Implementation)

Webhooks will be available for:
- Document verification status changes
- Company status updates
- Verification level changes

---

## SDKs and Libraries

### JavaScript/TypeScript
```bash
npm install @bluestock/api-client
```

### Python
```bash
pip install bluestock-api-client
```

---

## Support

For API support:
- Email: api-support@bluestock.com
- Documentation: https://docs.bluestock.com
- Status Page: https://status.bluestock.com
