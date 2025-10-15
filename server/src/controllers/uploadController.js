import cloudinary from '../config/cloudinary.js';
import pool from '../config/database.js';
import createError from 'http-errors';

export const uploadLogo = async (req, res, next) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: 'No file uploaded'
      });
    }

    const userId = req.user.id;

    // Upload to Cloudinary
    const result = await cloudinary.uploader.upload(
      `data:${req.file.mimetype};base64,${req.file.buffer.toString('base64')}`,
      {
        folder: 'company-logos',
        transformation: [
          { width: 300, height: 300, crop: 'fill', quality: 'auto' }
        ]
      }
    );

    // Update database with logo URL
    await pool.query(
      'UPDATE company_profile SET logo_url = $1, updated_at = CURRENT_TIMESTAMP WHERE owner_id = $2',
      [result.secure_url, userId]
    );

    res.json({
      success: true,
      message: 'Logo uploaded successfully',
      data: {
        logo_url: result.secure_url,
        public_id: result.public_id
      }
    });

  } catch (error) {
    next(error);
  }
};

export const uploadBanner = async (req, res, next) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: 'No file uploaded'
      });
    }

    const userId = req.user.id;

    // Upload to Cloudinary
    const result = await cloudinary.uploader.upload(
      `data:${req.file.mimetype};base64,${req.file.buffer.toString('base64')}`,
      {
        folder: 'company-banners',
        transformation: [
          { width: 1000, height: 300, crop: 'fill', quality: 'auto' }
        ]
      }
    );

    // Update database with banner URL
    await pool.query(
      'UPDATE company_profile SET banner_url = $1, updated_at = CURRENT_TIMESTAMP WHERE owner_id = $2',
      [result.secure_url, userId]
    );

    res.json({
      success: true,
      message: 'Banner uploaded successfully',
      data: {
        banner_url: result.secure_url,
        public_id: result.public_id
      }
    });

  } catch (error) {
    next(error);
  }
};
