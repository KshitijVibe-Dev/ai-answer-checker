const jwt = require('jsonwebtoken');
const User = require('../models/User');

const protect = async (req, res, next) => {
  let token;

  // Pehle check karenge ki kya token cookies mein hai
  if (req.cookies && req.cookies.accessToken) {
    token = req.cookies.accessToken;
  } 
  // Agar cookies mein nahi, toh headers mein check karenge (Postman wagera se test karne ke liye)
  else if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    token = req.headers.authorization.split(' ')[1];
  }

  if (!token) {
    return res.status(401).json({ success: false, message: 'Not authorized to access this route. Please login.' });
  }

  try {
    // Token ko verify karna
    const decoded = jwt.verify(token, process.env.JWT_ACCESS_SECRET);

    // Token se user ki ID nikal kar database se user ka data lana (password chhod kar)
    req.user = await User.findById(decoded.id).select('-password');
    next(); // Sab theek hai, ab aage badhne do
  } catch (error) {
    return res.status(401).json({ success: false, message: 'Token failed or expired. Please login again.' });
  }
};

module.exports = { protect };