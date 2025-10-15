import express from 'express';
import multer from 'multer';
import { uploadLogo, uploadBanner } from '../controllers/uploadController.js';
import { authenticateToken } from '../middleware/auth.js';

const router = express.Router();

// Configure multer for memory storage
const storage = multer.memoryStorage();
const upload = multer({
  storage,
  limits: {
    fileSize: 5 * 1024 * 1024, // 5MB limit
  },
  fileFilter: (req, file, cb) => {
    if (file.mimetype.startsWith('image/')) {
      cb(null, true);
    } else {
      cb(new Error('Only image files are allowed'), false);
    }
  }
});

// All routes require authentication
router.use(authenticateToken);

// Upload company logo
router.post('/logo', upload.single('logo'), uploadLogo);

// Upload company banner
router.post('/banner', upload.single('banner'), uploadBanner);

export default router;