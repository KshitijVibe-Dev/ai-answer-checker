const mongoose = require('mongoose');

// Ek single answer sheet ka format
const answerSheetSchema = new mongoose.Schema({
  fileName: String,
  fileUrl: String,
  status: {
    type: String,
    // Agar AI fail ho jaye toh manual_review me chala jayega
    enum: ['pending', 'processing', 'completed', 'failed', 'manual_review'],
    default: 'pending'
  },
  score: { type: Number, default: null },
  feedback: { type: String, default: null }
});

// Pura batch (1 QP + 10 Answer Sheets) ka format
const evaluationBatchSchema = new mongoose.Schema({
  // Kis user ne upload kiya (User model se link)
  user: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'User', 
    required: true 
  },
  questionPaperUrl: { 
    type: String, 
    required: true 
  },
  answerSheets: [answerSheetSchema],
  overallStatus: {
    type: String,
    // Agar 2 fail hue aur 8 pass, toh partial_failure dikhayega
    enum: ['pending', 'processing', 'completed', 'partial_failure'],
    default: 'pending'
  }
}, { 
  timestamps: true 
});

module.exports = mongoose.model('EvaluationBatch', evaluationBatchSchema);