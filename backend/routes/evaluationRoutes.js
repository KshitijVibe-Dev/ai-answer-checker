const express = require('express');
const { uploadForEvaluation } = require('../controllers/evaluationController');
const { protect } = require('../middlewares/authMiddleware');
const upload = require('../middlewares/uploadMiddleware');

const router = express.Router();

// Middleware rules: Exact 1 'questionPaper' aur maximum 10 'answerSheets' allow karni hain
const cpUpload = upload.fields([
  { name: 'questionPaper', maxCount: 1 },
  { name: 'answerSheets', maxCount: 10 }
]);

// POST request: Pehle login check (protect) -> phir 5MB PDF check (cpUpload) -> phir Main Logic
router.post('/upload', protect, cpUpload, uploadForEvaluation);

module.exports = router;