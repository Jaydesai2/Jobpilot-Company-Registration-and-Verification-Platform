import request from 'supertest';
import express from 'express';
import { getProfile, updateProfile, registerCompany } from '../companyController.js';
import pool from '../../config/database.js';

// Mock the database pool
jest.mock('../../config/database.js', () => ({
  query: jest.fn(),
}));

const app = express();
app.use(express.json());

// Mock authentication middleware
const mockAuth = (req, res, next) => {
  req.user = { id: 1, email: 'test@example.com', full_name: 'Test User' };
  next();
};

// Mock routes for testing
app.get('/company/profile', mockAuth, getProfile);
app.put('/company/profile', mockAuth, updateProfile);
app.post('/company/register', mockAuth, registerCompany);

describe('Company Controller', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('GET /company/profile', () => {
    it('should get company profile successfully', async () => {
      const mockProfile = {
        id: 1,
        owner_id: 1,
        company_name: 'Test Company',
        address: '123 Test St',
        city: 'Test City',
        state: 'Test State',
        country: 'Test Country',
        postal_code: '12345',
        website: 'https://testcompany.com',
        logo_url: 'https://example.com/logo.png',
        banner_url: 'https://example.com/banner.png',
        industry: 'Technology',
        founded_date: '2020-01-01',
        description: 'A test company',
        social_links: {},
        created_at: '2023-01-01T00:00:00Z',
        updated_at: '2023-01-01T00:00:00Z',
        email: 'test@example.com',
        full_name: 'Test User',
        mobile_no: '+919876543210',
        is_mobile_verified: true,
        is_email_verified: true,
      };

      pool.query.mockResolvedValueOnce({ rows: [mockProfile] });

      const response = await request(app)
        .get('/company/profile');

      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
      expect(response.body.data).toEqual(mockProfile);
    });

    it('should return 404 if company profile not found', async () => {
      pool.query.mockResolvedValueOnce({ rows: [] });

      const response = await request(app)
        .get('/company/profile');

      expect(response.status).toBe(404);
      expect(response.body.success).toBe(false);
      expect(response.body.message).toBe('Company profile not found');
    });
  });

  describe('PUT /company/profile', () => {
    it('should update company profile successfully', async () => {
      const updateData = {
        company_name: 'Updated Company',
        address: '456 Updated St',
        city: 'Updated City',
        state: 'Updated State',
        country: 'Updated Country',
        postal_code: '54321',
        website: 'https://updatedcompany.com',
        industry: 'Updated Industry',
        description: 'Updated description',
      };

      const updatedProfile = {
        id: 1,
        owner_id: 1,
        ...updateData,
        logo_url: 'https://example.com/logo.png',
        banner_url: 'https://example.com/banner.png',
        founded_date: '2020-01-01',
        social_links: {},
        created_at: '2023-01-01T00:00:00Z',
        updated_at: '2023-01-01T00:00:00Z',
      };

      pool.query.mockResolvedValueOnce({ rows: [updatedProfile] });

      const response = await request(app)
        .put('/company/profile')
        .send(updateData);

      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
      expect(response.body.message).toBe('Company profile updated successfully');
      expect(response.body.data).toEqual(updatedProfile);
    });

    it('should return 404 if company profile not found for update', async () => {
      const updateData = {
        company_name: 'Updated Company',
        address: '456 Updated St',
        city: 'Updated City',
        state: 'Updated State',
        country: 'Updated Country',
        postal_code: '54321',
        industry: 'Updated Industry',
      };

      pool.query.mockResolvedValueOnce({ rows: [] });

      const response = await request(app)
        .put('/company/profile')
        .send(updateData);

      expect(response.status).toBe(404);
      expect(response.body.success).toBe(false);
      expect(response.body.message).toBe('Company profile not found');
    });
  });

  describe('POST /company/register', () => {
    it('should register company successfully', async () => {
      const companyData = {
        company_name: 'New Company',
        address: '789 New St',
        city: 'New City',
        state: 'New State',
        country: 'New Country',
        postal_code: '67890',
        website: 'https://newcompany.com',
        industry: 'New Industry',
        description: 'A new company',
        social_links: {
          linkedin: 'https://linkedin.com/company/new',
          twitter: 'https://twitter.com/new',
        },
      };

      const registeredCompany = {
        id: 1,
        owner_id: 1,
        ...companyData,
        logo_url: null,
        banner_url: null,
        founded_date: null,
        created_at: '2023-01-01T00:00:00Z',
        updated_at: '2023-01-01T00:00:00Z',
      };

      // Mock no existing profile
      pool.query
        .mockResolvedValueOnce({ rows: [] }) // No existing profile
        .mockResolvedValueOnce({ rows: [registeredCompany] }); // Profile created

      const response = await request(app)
        .post('/company/register')
        .send(companyData);

      expect(response.status).toBe(201);
      expect(response.body.success).toBe(true);
      expect(response.body.message).toBe('Company profile created successfully');
      expect(response.body.data).toEqual(registeredCompany);
    });

    it('should return error if company profile already exists', async () => {
      const companyData = {
        company_name: 'Existing Company',
        address: '123 Existing St',
        city: 'Existing City',
        state: 'Existing State',
        country: 'Existing Country',
        postal_code: '12345',
        industry: 'Existing Industry',
      };

      // Mock existing profile
      pool.query.mockResolvedValueOnce({ rows: [{ id: 1 }] });

      const response = await request(app)
        .post('/company/register')
        .send(companyData);

      expect(response.status).toBe(400);
      expect(response.body.success).toBe(false);
      expect(response.body.message).toBe('Company profile already exists. Use PUT /api/company/profile to update.');
    });
  });
});
