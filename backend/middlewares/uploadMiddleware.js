const multer = require('multer');
const path = require('path');

// Storage configuration - file kahan save karni hai aur kya naam dena hai
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'uploads/'); // Humne jo naya folder banaya tha
  },
  filename: function (req, file, cb) {
    // File ka original naam preserve karte hue ek unique ID lagana
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, uniqueSuffix + '-' + file.originalname);
  }
});

// Security constraints lagana
const upload = multer({
  storage: storage,
  limits: { 
    fileSize: 5 * 1024 * 1024 // Exact 5MB ki limit jo aapne mangi thi
  },
  fileFilter: function (req, file, cb) {
    // Sirf PDF files allow karna
    if (file.mimetype === 'application/pdf') {
      cb(null, true);
    } else {
      cb(new Error('Strict Security: Only PDF files are allowed!'), false);
    }
  }
});

module.exports = upload;