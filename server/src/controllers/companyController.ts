import { Request, Response } from 'express';
import { validationResult } from 'express-validator';
import CompanyModel from '../models/companyModel.js';
import { logger } from '../utils/logger.js';

interface AuthRequest extends Request {
  company?: any;
}

export const getCompanyProfile = async (req: AuthRequest, res: Response) => {
  try {
    const company = req.company;

    if (!company) {
      return res.status(401).json({
        success: false,
        message: 'Not authenticated',
      });
    }

    // Get company profile
    const profile = await CompanyModel.getProfile(company.id);

    // Remove password from response
    const { password_hash, ...companyResponse } = company;

    res.status(200).json({
      success: true,
      data: {
        company: companyResponse,
        profile,
      },
    });
  } catch (error) {
    logger.error('Get company profile error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error',
    });
  }
};

export const updateCompanyProfile = async (req: AuthRequest, res: Response) => {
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

    const company = req.company;

    if (!company) {
      return res.status(401).json({
        success: false,
        message: 'Not authenticated',
      });
    }

    const updateData = req.body;

    // Update company basic info
    const updatedCompany = await CompanyModel.update(company.id, updateData);

    // Update or create profile
    let profile;
    const existingProfile = await CompanyModel.getProfile(company.id);
    
    if (existingProfile) {
      profile = await CompanyModel.updateProfile(company.id, updateData);
    } else {
      profile = await CompanyModel.createProfile(company.id, updateData);
    }

    // Remove password from response
    const { password_hash, ...companyResponse } = updatedCompany;

    logger.info(`Company profile updated: ${company.company_email}`);

    res.status(200).json({
      success: true,
      message: 'Company profile updated successfully',
      data: {
        company: companyResponse,
        profile,
      },
    });
  } catch (error) {
    logger.error('Update company profile error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error',
    });
  }
};

export const uploadCompanyLogo = async (req: AuthRequest, res: Response) => {
  try {
    const company = req.company;

    if (!company) {
      return res.status(401).json({
        success: false,
        message: 'Not authenticated',
      });
    }

    // In a real implementation, you would handle file upload here
    // For now, we'll simulate it
    const logoUrl = req.body.logoUrl || 'https://via.placeholder.com/150';

    // Update company with logo URL
    const updatedCompany = await CompanyModel.update(company.id, { logo_url: logoUrl });

    // Remove password from response
    const { password_hash, ...companyResponse } = updatedCompany;

    logger.info(`Company logo uploaded: ${company.company_email}`);

    res.status(200).json({
      success: true,
      message: 'Logo uploaded successfully',
      data: {
        company: companyResponse,
      },
    });
  } catch (error) {
    logger.error('Upload logo error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error',
    });
  }
};

export const deleteCompany = async (req: AuthRequest, res: Response) => {
  try {
    const company = req.company;

    if (!company) {
      return res.status(401).json({
        success: false,
        message: 'Not authenticated',
      });
    }

    // In a real implementation, you would soft delete or hard delete the company
    // For now, we'll just mark as inactive
    await CompanyModel.update(company.id, { is_verified: false });

    logger.info(`Company deleted: ${company.company_email}`);

    res.status(200).json({
      success: true,
      message: 'Company deleted successfully',
    });
  } catch (error) {
    logger.error('Delete company error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error',
    });
  }
};
