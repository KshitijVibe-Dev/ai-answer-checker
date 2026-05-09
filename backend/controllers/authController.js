const User = require('../models/User');
const jwt = require('jsonwebtoken');
const { z } = require('zod');

// ==========================================
// ZOD VALIDATION SCHEMAS (Strict Data Checking)
// ==========================================
const registerSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters")
});

const loginSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters")
});

// ==========================================
// HELPER FUNCTIONS (Tokens & Cookies)
// ==========================================

// 15-min Access Token aur 7-days Refresh Token generate karna
const generateTokens = (id) => {
  const accessToken = jwt.sign({ id }, process.env.JWT_ACCESS_SECRET, { expiresIn: '15m' });
  const refreshToken = jwt.sign({ id }, process.env.JWT_REFRESH_SECRET, { expiresIn: '7d' });
  return { accessToken, refreshToken };
};

// Cookies set karna (Strictly Secure, HttpOnly, SameSite)
const setCookies = (res, accessToken, refreshToken) => {
  const cookieOptions = {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'Strict',
  };

  res.cookie('accessToken', accessToken, { ...cookieOptions, maxAge: 15 * 60 * 1000 }); // 15 mins
  res.cookie('refreshToken', refreshToken, { ...cookieOptions, maxAge: 7 * 24 * 60 * 60 * 1000 }); // 7 days
};

// ==========================================
// MAIN CONTROLLER LOGIC
// ==========================================

// @desc    Register a new user
exports.registerUser = async (req, res) => {
  try {
    // Zod se data validate karo
    const parsedData = registerSchema.parse(req.body);

    // Check karo agar user pehle se hai
    const userExists = await User.findOne({ email: parsedData.email });
    if (userExists) {
      return res.status(400).json({ success: false, message: 'User already exists with this email' });
    }

    // Naya user banao
    const user = await User.create({
      name: parsedData.name,
      email: parsedData.email,
      password: parsedData.password,
    });

    // Tokens generate karke cookies mein daalo
    const { accessToken, refreshToken } = generateTokens(user._id);
    setCookies(res, accessToken, refreshToken);

    res.status(201).json({
      success: true,
      user: { id: user._id, name: user.name, email: user.email, role: user.role }
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ success: false, message: error.errors[0].message });
    }
    console.error(error);
    res.status(500).json({ success: false, message: 'Server Error during registration' });
  }
};

// @desc    Login user
exports.loginUser = async (req, res) => {
  try {
    // Zod se data validate karo
    const parsedData = loginSchema.parse(req.body);

    // Check karo user database mein hai ya nahi
    const user = await User.findOne({ email: parsedData.email });
    
    // matchPassword function humne User.js mein banaya tha
    if (!user || !(await user.matchPassword(parsedData.password))) {
      return res.status(401).json({ success: false, message: 'Invalid email or password' });
    }

    // Tokens generate karke cookies mein daalo
    const { accessToken, refreshToken } = generateTokens(user._id);
    setCookies(res, accessToken, refreshToken);

    res.status(200).json({
      success: true,
      user: { id: user._id, name: user.name, email: user.email, role: user.role }
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ success: false, message: error.errors[0].message });
    }
    console.error(error);
    res.status(500).json({ success: false, message: 'Server Error during login' });
  }
};

// @desc    Logout user (Cookies hatana)
exports.logoutUser = (req, res) => {
  res.cookie('accessToken', '', { httpOnly: true, expires: new Date(0) });
  res.cookie('refreshToken', '', { httpOnly: true, expires: new Date(0) });
  res.status(200).json({ success: true, message: 'Logged out successfully' });
};

// @desc    Refresh Access Token (Jab 15 min baad token expire ho jaye)
exports.refreshToken = (req, res) => {
  const refreshToken = req.cookies.refreshToken;

  if (!refreshToken) {
    return res.status(401).json({ success: false, message: 'Not authorized, no refresh token found' });
  }

  try {
    // Refresh token verify karo
    const decoded = jwt.verify(refreshToken, process.env.JWT_REFRESH_SECRET);
    
    // Naya 15-min wala access token banao
    const accessToken = jwt.sign({ id: decoded.id }, process.env.JWT_ACCESS_SECRET, { expiresIn: '15m' });
    
    // Sirf access token wali cookie update karo
    res.cookie('accessToken', accessToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'Strict',
      maxAge: 15 * 60 * 1000 // 15 mins
    });

    res.status(200).json({ success: true, message: 'Access token refreshed successfully' });
  } catch (error) {
    res.status(401).json({ success: false, message: 'Not authorized, refresh token failed or expired' });
  }
};