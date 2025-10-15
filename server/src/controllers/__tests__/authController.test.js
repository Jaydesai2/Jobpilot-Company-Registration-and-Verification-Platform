import request from 'supertest';
import express from 'express';
import bcrypt from 'bcrypt';
import { register, login, verifyEmail, verifyMobile } from '../authController.js';
import pool from '../../config/database.js';

// Mock the database pool
jest.mock('../../config/database.js', () => ({
  query: jest.fn(),
}));

const app = express();
app.use(express.json());

// Mock routes for testing
app.post('/auth/register', register);
app.post('/auth/login', login);
app.get('/auth/verify-email', verifyEmail);
app.post('/auth/verify-mobile', verifyMobile);

describe('Auth Controller', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('POST /auth/register', () => {
    it('should register a new user successfully', async () => {
      const userData = {
        email: 'test@example.com',
        password: 'password123',
        full_name: 'Test User',
        gender: 'm',
        mobile_no: '+919876543210',
        signup_type: 'e',
      };

      // Mock database responses
      pool.query
        .mockResolvedValueOnce({ rows: [] }) // No existing user
        .mockResolvedValueOnce({ 
          rows: [{ id: 1, email: userData.email, full_name: userData.full_name }] 
        }); // User created

      const response = await request(app)
        .post('/auth/register')
        .send(userData);

      expect(response.status).toBe(201);
      expect(response.body.success).toBe(true);
      expect(response.body.message).toBe('User registered successfully. Please verify mobile OTP.');
      expect(response.body.data.user_id).toBe(1);
    });

    it('should return error if user already exists', async () => {
      const userData = {
        email: 'existing@example.com',
        password: 'password123',
        full_name: 'Test User',
        gender: 'm',
        mobile_no: '+919876543210',
        signup_type: 'e',
      };

      // Mock existing user
      pool.query.mockResolvedValueOnce({ 
        rows: [{ id: 1, email: userData.email }] 
      });

      const response = await request(app)
        .post('/auth/register')
        .send(userData);

      expect(response.status).toBe(400);
      expect(response.body.success).toBe(false);
      expect(response.body.message).toBe('User already exists with this email or mobile number');
    });
  });

  describe('POST /auth/login', () => {
    it('should login user successfully', async () => {
      const loginData = {
        email: 'test@example.com',
        password: 'password123',
      };

      const hashedPassword = await bcrypt.hash(loginData.password, 12);
      
      // Mock user found
      pool.query.mockResolvedValueOnce({
        rows: [{
          id: 1,
          email: loginData.email,
          password: hashedPassword,
          full_name: 'Test User',
        }]
      });

      const response = await request(app)
        .post('/auth/login')
        .send(loginData);

      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
      expect(response.body.message).toBe('Login successful');
      expect(response.body.data.token).toBeDefined();
      expect(response.body.data.user.email).toBe(loginData.email);
    });

    it('should return error for invalid credentials', async () => {
      const loginData = {
        email: 'nonexistent@example.com',
        password: 'wrongpassword',
      };

      // Mock no user found
      pool.query.mockResolvedValueOnce({ rows: [] });

      const response = await request(app)
        .post('/auth/login')
        .send(loginData);

      expect(response.status).toBe(401);
      expect(response.body.success).toBe(false);
      expect(response.body.message).toBe('Invalid credentials');
    });

    it('should return error for wrong password', async () => {
      const loginData = {
        email: 'test@example.com',
        password: 'wrongpassword',
      };

      const hashedPassword = await bcrypt.hash('correctpassword', 12);
      
      // Mock user found with different password
      pool.query.mockResolvedValueOnce({
        rows: [{
          id: 1,
          email: loginData.email,
          password: hashedPassword,
          full_name: 'Test User',
        }]
      });

      const response = await request(app)
        .post('/auth/login')
        .send(loginData);

      expect(response.status).toBe(401);
      expect(response.body.success).toBe(false);
      expect(response.body.message).toBe('Invalid credentials');
    });
  });

  describe('POST /auth/verify-mobile', () => {
    it('should verify mobile number successfully', async () => {
      const verifyData = {
        mobile_no: '+919876543210',
        otp: '123456',
      };

      // Mock successful verification
      pool.query.mockResolvedValueOnce({ rowCount: 1 });

      const response = await request(app)
        .post('/auth/verify-mobile')
        .send(verifyData);

      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
      expect(response.body.message).toBe('Mobile number verified successfully');
    });
  });
});
