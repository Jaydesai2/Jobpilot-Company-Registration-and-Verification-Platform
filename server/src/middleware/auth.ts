import jwt from 'jsonwebtoken';
import { Request, Response, NextFunction } from 'express';
import CompanyModel from '../models/companyModel.js';

interface AuthRequest extends Request {
  company?: any;
}

const generateToken = (companyId: number): string => {
  return jwt.sign(
    { id: companyId },
    process.env.JWT_SECRET || 'fallback-secret',
    { expiresIn: process.env.JWT_EXPIRES_IN || '1h' } as jwt.SignOptions
  );
};

const verifyToken = (token: string): any => {
  return jwt.verify(token, process.env.JWT_SECRET || 'fallback-secret');
};

export const protect = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    let token: string | undefined;

    // Get token from header
    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
      token = req.headers.authorization.split(' ')[1];
    }

    if (!token) {
      return res.status(401).json({
        success: false,
        message: 'Access denied. No token provided.',
      });
    }

    // Verify token
    const decoded = verifyToken(token);
    
    // Get company from token
    const company = await CompanyModel.findById(decoded.id);
    
    if (!company) {
      return res.status(401).json({
        success: false,
        message: 'Token is not valid. Company not found.',
      });
    }

    // Add company to request object
    req.company = company;
    next();
  } catch (error) {
    console.error('Auth middleware error:', error);
    return res.status(401).json({
      success: false,
      message: 'Token is not valid.',
    });
  }
};

export const optionalAuth = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    let token: string | undefined;

    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
      token = req.headers.authorization.split(' ')[1];
    }

    if (token) {
      const decoded = verifyToken(token);
      const company = await CompanyModel.findById(decoded.id);
      if (company) {
        req.company = company;
      }
    }

    next();
  } catch (error) {
    // Continue without authentication for optional auth
    next();
  }
};

export const restrictTo = (...roles: string[]) => {
  return (req: AuthRequest, res: Response, next: NextFunction) => {
    if (!req.company) {
      return res.status(401).json({
        success: false,
        message: 'Access denied. Please log in.',
      });
    }

    // For now, we'll implement basic role checking
    // You can extend this based on your role system
    if (roles.length && !req.company.is_verified) {
      return res.status(403).json({
        success: false,
        message: 'Access denied. Account not verified.',
      });
    }

    next();
  };
};

export { generateToken, verifyToken };
