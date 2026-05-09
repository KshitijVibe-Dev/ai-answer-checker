const express = require('express');
const rateLimit = require('express-rate-limit');
const { registerUser, loginUser, logoutUser, refreshToken } = require('../controllers/authController');

const router = express.Router();

// ==========================================
// LOGIN RATE LIMITER (Security Requirement)
// ==========================================
// Max 5 attempts per 15 minutes for login route
const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 5, // Limit each IP to 5 login requests per `window`
  message: { 
    success: false, 
    message: 'Too many login attempts from this IP, please try again after 15 minutes' 
  },
  standardHeaders: true,
  legacyHeaders: false,
});

// ==========================================
// AUTHENTICATION ROUTES
// ==========================================
router.post('/register', registerUser);
router.post('/login', loginLimiter, loginUser); // Yahan limiter lagaya hai
router.post('/logout', logoutUser);
router.post('/refresh', refreshToken);

module.exports = router;