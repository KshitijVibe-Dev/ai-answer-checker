const express = require("express");
const cors = require("cors");
const multer = require("multer");
const fs = require("fs");
const path = require("path");
const axios = require("axios"); // Naya: Python AI worker se baat karne ke liye

const app = express();
app.use(cors());
app.use(express.json());

const uploadDir = path.join(__dirname, "uploads");
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir);
}

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "uploads/");
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + "-" + file.originalname);
  },
});

const upload = multer({ storage: storage });

app.post(
  "/api/upload",
  upload.fields([
    { name: "questionPaper", maxCount: 1 },
    { name: "answerSheets", maxCount: 50 },
  ]),
  async (req, res) => { // Dhyan dein: isko async banaya hai taaki Python ka wait kar sake
    try {
      if (!req.files || !req.files.questionPaper || !req.files.answerSheets) {
        return res.status(400).json({ error: "Question Paper aur Answer Sheets dono zaroori hain!" });
      }

      console.log("✅ Files successfully receive ho gayin!");

      // 1. Files ka pura rasta (Absolute Path) nikalna
      const qpPath = path.resolve(req.files.questionPaper[0].path);
      const asPaths = req.files.answerSheets.map(file => path.resolve(file.path));

      console.log("🚀 Python AI Worker ko grading ke liye bhej rahe hain...");

      // 2. Python Worker (FastAPI) ko call karna
      try {
        const aiResponse = await axios.post("http://localhost:8000/grade", {
          question_paper_path: qpPath,
          answer_sheet_paths: asPaths
        });

        console.log("🎯 AI ne grading kar di!");

        // 3. AI ka result seedha Frontend ko bhej dena
        res.status(200).json({
          message: "Grading successful!",
          results: aiResponse.data
        });

      } catch (aiError) {
        console.error("❌ Python Worker se error aaya:", aiError.message);
        res.status(500).json({ error: "AI Engine ne response nahi diya. Kya worker chalu hai aur /grade route bana hai?" });
      }

    } catch (error) {
      console.error("❌ Upload error:", error);
      res.status(500).json({ error: "Server mein kuch gadbad ho gayi files save karte waqt." });
    }
  }
);

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`🚀 Backend Server ekdum mast chal raha hai Port ${PORT} par!`);
});