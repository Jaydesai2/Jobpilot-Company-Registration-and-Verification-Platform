import express from 'express';
import { 
  getCompanyProfile, 
  updateCompanyProfile,
  uploadCompanyLogo,
  deleteCompany
} from '../controllers/companyController.js';
import { protect } from '../middleware/auth.js';
import { validateCompanyProfileUpdate } from '../middleware/validation.js';

const router = express.Router();

router.get('/profile', protect, getCompanyProfile);
router.put('/profile', protect, validateCompanyProfileUpdate, updateCompanyProfile);
router.post('/logo', protect, uploadCompanyLogo);
router.delete('/', protect, deleteCompany);

export default router;