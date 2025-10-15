import express from 'express';
import { 
  registerCompany, 
  loginCompany, 
  verifyOtp, 
  sendOtp,
  getMe,
  logoutCompany
} from '../controllers/authController.js';
import { 
  validateRegistration, 
  validateLogin, 
  validateOTP 
} from '../middleware/validation.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.post('/register', validateRegistration, registerCompany);
router.post('/login', validateLogin, loginCompany);
router.post('/send-otp', sendOtp);
router.post('/verify-otp', validateOTP, verifyOtp);
router.get('/me', protect, getMe);
router.post('/logout', protect, logoutCompany);

export default router;