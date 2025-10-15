import pool from '../config/database.js';
import createError from 'http-errors';

export const getProfile = async (req, res, next) => {
  try {
    const userId = req.user.id;

    const result = await pool.query(
      `SELECT cp.*, u.email, u.full_name, u.mobile_no, u.is_mobile_verified, u.is_email_verified
       FROM company_profile cp
       JOIN users u ON cp.owner_id = u.id
       WHERE cp.owner_id = $1`,
      [userId]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Company profile not found'
      });
    }

    const profile = result.rows[0];

    res.json({
      success: true,
      data: profile
    });

  } catch (error) {
    next(error);
  }
};

export const updateProfile = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const {
      company_name,
      address,
      city,
      state,
      country,
      postal_code,
      website,
      industry,
      founded_date,
      description,
      social_links
    } = req.body;

    const result = await pool.query(
      `UPDATE company_profile 
       SET company_name = $1, address = $2, city = $3, state = $4, country = $5, 
           postal_code = $6, website = $7, industry = $8, founded_date = $9, 
           description = $10, social_links = $11, updated_at = CURRENT_TIMESTAMP
       WHERE owner_id = $12
       RETURNING *`,
      [
        company_name, address, city, state, country, postal_code,
        website, industry, founded_date, description, 
        social_links ? JSON.stringify(social_links) : null,
        userId
      ]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Company profile not found'
      });
    }

    res.json({
      success: true,
      message: 'Company profile updated successfully',
      data: result.rows[0]
    });

  } catch (error) {
    next(error);
  }
};

export const registerCompany = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const {
      company_name,
      address,
      city,
      state,
      country,
      postal_code,
      website,
      industry,
      founded_date,
      description,
      social_links
    } = req.body;

    // Check if company profile already exists
    const existingProfile = await pool.query(
      'SELECT id FROM company_profile WHERE owner_id = $1',
      [userId]
    );

    if (existingProfile.rows.length > 0) {
      return res.status(400).json({
        success: false,
        message: 'Company profile already exists. Use PUT /api/company/profile to update.'
      });
    }

    const result = await pool.query(
      `INSERT INTO company_profile 
       (owner_id, company_name, address, city, state, country, postal_code, 
        website, industry, founded_date, description, social_links)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12)
       RETURNING *`,
      [
        userId, company_name, address, city, state, country, postal_code,
        website, industry, founded_date, description,
        social_links ? JSON.stringify(social_links) : null
      ]
    );

    res.status(201).json({
      success: true,
      message: 'Company profile created successfully',
      data: result.rows[0]
    });

  } catch (error) {
    next(error);
  }
};
