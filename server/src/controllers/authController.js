import bcrypt from 'bcrypt';
import pool from '../config/database.js';
import { auth } from '../config/firebase.js';
import { generateToken } from '../utils/jwt.js';
import createError from 'http-errors';

export const register = async (req, res, next) => {
  try {
    const { email, password, full_name, gender, mobile_no, signup_type } = req.body;

    // Check if user already exists
    const existingUser = await pool.query(
      'SELECT id FROM users WHERE email = $1 OR mobile_no = $2',
      [email, mobile_no]
    );

    if (existingUser.rows.length > 0) {
      return res.status(400).json({
        success: false,
        message: 'User already exists with this email or mobile number'
      });
    }

    // Hash password
    const saltRounds = 12;
    const hashedPassword = await bcrypt.hash(password, saltRounds);

    // Create user in database
    const userResult = await pool.query(
      `INSERT INTO users (email, password, full_name, gender, mobile_no, signup_type, is_mobile_verified, is_email_verified)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8) RETURNING id, email, full_name`,
      [email, hashedPassword, full_name, gender, mobile_no, signup_type, false, false]
    );

    const user = userResult.rows[0];

    // TODO: Send SMS OTP via Firebase
    // TODO: Send email verification link via Firebase

    res.status(201).json({
      success: true,
      message: 'User registered successfully. Please verify mobile OTP.',
      data: { user_id: user.id }
    });

  } catch (error) {
    next(error);
  }
};

export const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    // Find user
    const userResult = await pool.query(
      'SELECT id, email, password, full_name FROM users WHERE email = $1',
      [email]
    );

    if (userResult.rows.length === 0) {
      return res.status(401).json({
        success: false,
        message: 'Invalid credentials'
      });
    }

    const user = userResult.rows[0];

    // Verify password
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      return res.status(401).json({
        success: false,
        message: 'Invalid credentials'
      });
    }

    // Generate JWT token
    const token = generateToken({ userId: user.id, email: user.email });

    res.json({
      success: true,
      message: 'Login successful',
      data: {
        token,
        user: {
          id: user.id,
          email: user.email,
          full_name: user.full_name
        }
      }
    });

  } catch (error) {
    next(error);
  }
};

export const verifyEmail = async (req, res, next) => {
  try {
    // TODO: Implement Firebase email verification
    res.json({
      success: true,
      message: 'Email verification endpoint - to be implemented'
    });
  } catch (error) {
    next(error);
  }
};

export const verifyMobile = async (req, res, next) => {
  try {
    const { mobile_no, otp } = req.body;

    // TODO: Implement Firebase SMS OTP verification
    // For now, just update the database
    await pool.query(
      'UPDATE users SET is_mobile_verified = true WHERE mobile_no = $1',
      [mobile_no]
    );

    res.json({
      success: true,
      message: 'Mobile number verified successfully'
    });

  } catch (error) {
    next(error);
  }
};
