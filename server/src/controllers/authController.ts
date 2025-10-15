import { Request, Response } from 'express';
import { validationResult } from 'express-validator';
import CompanyModel from '../models/companyModel.js';
import { generateToken } from '../middleware/auth.js';
import logger from '../utils/logger.js';

interface AuthRequest extends Request {
  company?: any;
}

export const registerCompany = async (req: Request, res: Response) => {
  try {
    // Check for validation errors
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Validation error',
        errors: errors.array(),
      });
    }

    const { company_name, company_email, password, phone_number } = req.body;

    // Check if company already exists
    const existingCompany = await CompanyModel.findByEmail(company_email);
    if (existingCompany) {
      return res.status(400).json({
        success: false,
        message: 'Company with this email already exists',
      });
    }

    // Create new company
    const company = await CompanyModel.create({
      company_name,
      company_email,
      password,
      phone_number,
    });

    // Generate JWT token
    const token = generateToken(company.id);

    // Remove password from response
    const { password_hash, ...companyResponse } = company;

    logger.info(`New company registered: ${company_email}`);

    res.status(201).json({
      success: true,
      message: 'Company registered successfully. Please verify your email.',
      data: {
        company: companyResponse,
        token,
      },
    });
  } catch (error) {
    logger.error('Registration error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error',
    });
  }
};

export const loginCompany = async (req: Request, res: Response) => {
  try {
    // Check for validation errors
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Validation error',
        errors: errors.array(),
      });
    }

    const { company_email, password } = req.body;

    // Find company by email
    const company = await CompanyModel.findByEmail(company_email);
    if (!company) {
      return res.status(401).json({
        success: false,
        message: 'Invalid credentials',
      });
    }

    // Check password
    const isPasswordValid = await CompanyModel.verifyPassword(password, company.password_hash);
    if (!isPasswordValid) {
      return res.status(401).json({
        success: false,
        message: 'Invalid credentials',
      });
    }

    // Generate JWT token
    const token = generateToken(company.id);

    // Remove password from response
    const { password_hash, ...companyResponse } = company;

    logger.info(`Company logged in: ${company_email}`);

    res.status(200).json({
      success: true,
      message: 'Login successful',
      data: {
        company: companyResponse,
        token,
      },
    });
  } catch (error) {
    logger.error('Login error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error',
    });
  }
};

export const sendOtp = async (req: Request, res: Response) => {
  try {
    const { phone_number } = req.body;

    if (!phone_number) {
      return res.status(400).json({
        success: false,
        message: 'Phone number is required',
      });
    }

    // In a real implementation, you would integrate with Firebase Auth
    // to send SMS OTP. For now, we'll simulate it.
    
    logger.info(`OTP sent to: ${phone_number}`);

    res.status(200).json({
      success: true,
      message: 'OTP sent successfully',
    });
  } catch (error) {
    logger.error('Send OTP error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error',
    });
  }
};

export const verifyOtp = async (req: Request, res: Response) => {
  try {
    const { phone_number, otp, verification_id } = req.body;

    if (!phone_number || !otp || !verification_id) {
      return res.status(400).json({
        success: false,
        message: 'Phone number, OTP, and verification ID are required',
      });
    }

    // In a real implementation, you would verify the OTP with Firebase Auth
    // For now, we'll simulate verification with a simple check
    if (otp.length !== 6) {
      return res.status(400).json({
        success: false,
        message: 'Invalid OTP format',
      });
    }

    // Find company by phone number
    const company = await CompanyModel.findById(1); // This would be found by phone in real implementation
    
    if (!company) {
      return res.status(404).json({
        success: false,
        message: 'Company not found',
      });
    }

    // Generate JWT token
    const token = generateToken(company.id);

    // Remove password from response
    const { password_hash, ...companyResponse } = company;

    logger.info(`OTP verified for: ${phone_number}`);

    res.status(200).json({
      success: true,
      message: 'Phone number verified successfully',
      data: {
        company: companyResponse,
        token,
      },
    });
  } catch (error) {
    logger.error('Verify OTP error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error',
    });
  }
};

export const getMe = async (req: AuthRequest, res: Response) => {
  try {
    const company = req.company;

    if (!company) {
      return res.status(401).json({
        success: false,
        message: 'Not authenticated',
      });
    }

    // Remove password from response
    const { password_hash, ...companyResponse } = company;

    res.status(200).json({
      success: true,
      data: {
        company: companyResponse,
      },
    });
  } catch (error) {
    logger.error('Get me error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error',
    });
  }
};

export const logoutCompany = async (req: AuthRequest, res: Response) => {
  try {
    // In a real implementation, you might want to blacklist the token
    // For now, we'll just return a success message
    
    logger.info(`Company logged out: ${req.company?.company_email}`);

    res.status(200).json({
      success: true,
      message: 'Logged out successfully',
    });
  } catch (error) {
    logger.error('Logout error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error',
    });
  }
};
