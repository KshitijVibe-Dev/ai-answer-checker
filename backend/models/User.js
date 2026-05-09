const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

// User ka structure (schema) define kar rahe hain
const userSchema = new mongoose.Schema({
  name: { 
    type: String, 
    required: true 
  },
  email: { 
    type: String, 
    required: true, 
    unique: true 
  },
  password: { 
    type: String, 
    required: true 
  },
  role: { 
    type: String, 
    default: 'user' 
  }
}, { 
  timestamps: true // Ye automatically createdAt aur updatedAt add kar dega
});

// Password database mein save hone se pehle encrypt (hash) karna
userSchema.pre('save', async function (next) {
  // Agar password change nahi hua hai, toh aage badh jao
  if (!this.isModified('password')) {
    next();
  }
  
  // Password ko secure banane ke liye 'salt' add karna aur hash karna
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
});

// Login ke time password check karne ka function
userSchema.methods.matchPassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

const User = mongoose.model('User', userSchema);
module.exports = User;