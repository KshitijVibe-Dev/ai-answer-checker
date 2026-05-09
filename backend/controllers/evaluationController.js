const EvaluationBatch = require('../models/EvaluationBatch');
const { evaluationQueue } = require('../config/queue');

// @desc    Upload Question Paper & 10 Answer Sheets
// @route   POST /api/evaluate/upload
exports.uploadForEvaluation = async (req, res) => {
  try {
    // 1. Check karna ki dono files (QP aur Answer Sheets) aayi hain ya nahi
    if (!req.files || !req.files['questionPaper'] || !req.files['answerSheets']) {
      return res.status(400).json({ 
        success: false, 
        message: 'Please upload exactly 1 Question Paper and up to 10 Answer Sheets.' 
      });
    }

    const questionPaperFile = req.files['questionPaper'][0];
    const answerSheetFiles = req.files['answerSheets'];

    // Strict Rule: Max 10 answer sheets allowed
    if (answerSheetFiles.length > 10) {
      return res.status(400).json({ 
        success: false, 
        message: 'Maximum 10 answer sheets allowed per batch.' 
      });
    }

    // 2. Answer sheets ka data Database ke hisaab se format karna
    const answerSheetsForDb = answerSheetFiles.map(file => ({
      fileName: file.originalname,
      fileUrl: file.path, // Abhi ye local folder ka path hai (baad mein AWS S3 hoga)
      status: 'pending'
    }));

    // 3. Database mein pura Batch (QP + 10 Sheets) save karna
    const newBatch = await EvaluationBatch.create({
      user: req.user._id, // Ye ID humein authMiddleware (Security Lock) se mili hai
      questionPaperUrl: questionPaperFile.path,
      answerSheets: answerSheetsForDb,
      overallStatus: 'pending'
    });

    // 4. Redis Queue ke liye 10 alag-alag jobs banana
    const jobsToQueue = newBatch.answerSheets.map(sheet => ({
      name: 'check-paper', // Job ka naam
      data: {
        batchId: newBatch._id,
        sheetId: sheet._id,
        questionPaperUrl: newBatch.questionPaperUrl,
        answerSheetUrl: sheet.fileUrl,
        userId: req.user._id
      }
    }));

    // 5. Saare 10 jobs ek sath Queue mein daal dena
    await evaluationQueue.addBulk(jobsToQueue);

    // 6. Frontend ko turant fast response dena (ki processing shuru ho gayi)
    res.status(201).json({
      success: true,
      message: 'Files uploaded successfully. AI Evaluation started!',
      batchId: newBatch._id
    });

  } catch (error) {
    console.error('[Upload Error]:', error);
    res.status(500).json({ success: false, message: 'Server error during file upload and queueing.' });
  }
};