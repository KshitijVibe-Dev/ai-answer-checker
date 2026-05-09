"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { UploadCloud, FileText, FileImage, ShieldCheck, Loader2, CheckCircle, MessageSquare, ThumbsUp, TrendingUp, RefreshCcw } from "lucide-react";
import axios from "axios";
import toast, { Toaster } from "react-hot-toast";

export default function Dashboard() {
  const [questionPaper, setQuestionPaper] = useState(null);
  const [answerSheets, setAnswerSheets] = useState([]);
  const [isUploading, setIsUploading] = useState(false);
  const [gradingResults, setGradingResults] = useState(null); 

  const handleQuestionPaper = (e) => {
    if (e.target.files[0]) setQuestionPaper(e.target.files[0]);
  };

  const handleAnswerSheets = (e) => {
    if (e.target.files) setAnswerSheets(Array.from(e.target.files));
  };

  const handleUpload = async () => {
    if (!questionPaper || answerSheets.length === 0) {
      toast.error("Question Paper aur Answer Sheets dono upload karna zaroori hai!");
      return;
    }

    setIsUploading(true);
    const toastId = toast.loading("AI is analyzing and grading the papers...");

    const formData = new FormData();
    formData.append("questionPaper", questionPaper);
    answerSheets.forEach((file) => {
      formData.append("answerSheets", file);
    });

    try {
      const response = await axios.post("http://localhost:5000/api/upload", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      toast.success("Grading Complete!", { id: toastId });
      
      if (response.data.results && response.data.results.scores) {
        setGradingResults(response.data.results.scores);
      }
      
    } catch (error) {
      console.error("Upload error:", error);
      toast.error("Grading failed. Please check the server connection.", { id: toastId });
    } finally {
      setIsUploading(false);
    }
  };

  const resetDashboard = () => {
    setQuestionPaper(null);
    setAnswerSheets([]);
    setGradingResults(null);
  };

  return (
    <div className="min-h-screen bg-[#fafafa] p-8 font-sans text-gray-900">
      <Toaster position="top-center" reverseOrder={false} />
      
      <header className="max-w-5xl mx-auto flex justify-between items-center mb-12">
        <div className="flex items-center gap-2 font-black text-2xl tracking-tighter">
          <div className="w-5 h-5 bg-[#f26202] rounded-sm"></div>
          Workspace
        </div>
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 bg-gray-200 rounded-full border-2 border-white shadow-sm"></div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto">
        
        {gradingResults ? (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="w-full">
            <div className="flex justify-between items-center mb-8">
              <div>
                <h1 className="text-4xl font-extrabold tracking-tight mb-2">Grading Report</h1>
                <p className="text-gray-500">Comprehensive AI evaluation completed.</p>
              </div>
              <button 
                onClick={resetDashboard}
                className="flex items-center gap-2 px-6 py-3 bg-white border border-gray-200 rounded-xl font-bold text-gray-700 hover:border-[#f26202] hover:text-[#f26202] transition-colors shadow-sm"
              >
                <RefreshCcw size={18} /> Grade Another Batch
              </button>
            </div>

            <div className="grid grid-cols-1 gap-8">
              {gradingResults.map((result, index) => (
                <div key={index} className="bg-white p-8 rounded-2xl border border-gray-200 shadow-sm flex flex-col md:flex-row gap-8 items-start">
                  
                  {/* Score Box */}
                  <div className="flex flex-col items-center justify-center p-8 bg-gray-50 rounded-xl border border-gray-100 min-w-[220px]">
                    <span className="text-sm font-bold text-gray-500 mb-2 tracking-widest uppercase">Total Score</span>
                    <div className="text-6xl font-black text-gray-900 mb-2">
                      {result.total_marks}<span className="text-2xl text-gray-400">/100</span>
                    </div>
                    <div className="flex items-center gap-1 text-xs font-bold text-gray-400 mt-4">
                      <CheckCircle size={14} className="text-green-500" /> {result.file}
                    </div>
                  </div>

                  {/* Detailed Analysis Section */}
                  <div className="flex-1 w-full space-y-4">
                    
                    {/* Overall Feedback */}
                    <div className="p-5 bg-blue-50/50 rounded-xl border border-blue-100">
                      <div className="flex items-center gap-2 mb-2 text-blue-600">
                        <MessageSquare size={18} />
                        <h3 className="text-md font-bold text-gray-900">Overall Feedback</h3>
                      </div>
                      <p className="text-gray-700 text-sm leading-relaxed font-medium">{result.detailed_feedback}</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {/* What went well (Positive) */}
                      <div className="p-5 bg-green-50/50 rounded-xl border border-green-200 shadow-sm">
                        <div className="flex items-center gap-2 mb-2 text-green-700">
                          <ThumbsUp size={18} />
                          <h3 className="text-md font-bold text-gray-900">What Went Well</h3>
                        </div>
                        <p className="text-green-800 text-sm leading-relaxed">{result.positive_points}</p>
                      </div>

                      {/* Areas for Improvement (Constructive) */}
                      <div className="p-5 bg-orange-50/50 rounded-xl border border-orange-200 shadow-sm">
                        <div className="flex items-center gap-2 mb-2 text-[#f26202]">
                          <TrendingUp size={18} />
                          <h3 className="text-md font-bold text-gray-900">Areas to Improve</h3>
                        </div>
                        <p className="text-orange-900 text-sm leading-relaxed">{result.improvements}</p>
                      </div>
                    </div>

                  </div>

                </div>
              ))}
            </div>
          </motion.div>
        ) : (
          /* Puraana Upload UI... (Code truncated slightly for brevity, wahi upload blocks rahenge) */
          <>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-10">
              <h1 className="text-4xl font-extrabold tracking-tight mb-2">Upload Documents</h1>
              <p className="text-gray-500">Upload the question paper and student answer sheets to begin grading.</p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 }} className="bg-white p-8 rounded-2xl border border-gray-200 shadow-sm hover:border-orange-200 transition-colors relative">
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-3 bg-orange-50 text-[#f26202] rounded-lg"><FileText size={24} /></div>
                  <div>
                    <h2 className="text-xl font-bold">Question Paper</h2>
                    <p className="text-sm text-gray-500">Upload the master question file (PDF)</p>
                  </div>
                </div>

                <label className="flex flex-col items-center justify-center w-full h-48 border-2 border-gray-300 border-dashed rounded-xl cursor-pointer bg-gray-50 hover:bg-gray-100 transition relative overflow-hidden">
                  <input type="file" className="hidden" accept=".pdf" onChange={handleQuestionPaper} disabled={isUploading} />
                  <div className="flex flex-col items-center justify-center pt-5 pb-6">
                    <UploadCloud className="w-10 h-10 text-gray-400 mb-3" />
                    <p className="mb-2 text-sm text-gray-600"><span className="font-semibold text-[#f26202]">Click to upload</span></p>
                  </div>
                </label>

                {questionPaper && (
                  <div className="mt-4 p-3 bg-green-50 border border-green-200 rounded-lg flex items-center gap-2 text-green-700 text-sm font-semibold">
                    <ShieldCheck size={18} /> {questionPaper.name} selected
                  </div>
                )}
              </motion.div>

              <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }} className="bg-white p-8 rounded-2xl border border-gray-200 shadow-sm hover:border-blue-200 transition-colors">
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-3 bg-blue-50 text-blue-600 rounded-lg"><FileImage size={24} /></div>
                  <div>
                    <h2 className="text-xl font-bold">Answer Sheets</h2>
                    <p className="text-sm text-gray-500">Upload student responses (PDF/Images)</p>
                  </div>
                </div>

                <label className="flex flex-col items-center justify-center w-full h-48 border-2 border-gray-300 border-dashed rounded-xl cursor-pointer bg-gray-50 hover:bg-gray-100 transition">
                  <input type="file" className="hidden" multiple accept=".pdf,.jpg,.jpeg,.png" onChange={handleAnswerSheets} disabled={isUploading} />
                  <div className="flex flex-col items-center justify-center pt-5 pb-6">
                    <UploadCloud className="w-10 h-10 text-gray-400 mb-3" />
                    <p className="mb-2 text-sm text-gray-600"><span className="font-semibold text-blue-600">Click to upload</span></p>
                  </div>
                </label>

                {answerSheets.length > 0 && (
                  <div className="mt-4 p-3 bg-blue-50 border border-blue-200 rounded-lg flex items-center gap-2 text-blue-700 text-sm font-semibold">
                    <ShieldCheck size={18} /> {answerSheets.length} file(s) selected
                  </div>
                )}
              </motion.div>
            </div>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="mt-12 flex justify-end">
              <button 
                onClick={handleUpload}
                disabled={!questionPaper || answerSheets.length === 0 || isUploading}
                className={`px-10 py-4 rounded-xl font-bold text-lg transition-all flex items-center gap-3 ${
                  questionPaper && answerSheets.length > 0 && !isUploading
                  ? "bg-[#f26202] text-white hover:scale-105 shadow-lg shadow-orange-500/30" 
                  : "bg-gray-200 text-gray-400 cursor-not-allowed"
                }`}
              >
                {isUploading ? (
                  <><Loader2 className="animate-spin" size={24} /> Grading in Progress...</>
                ) : (
                  "Start AI Grading"
                )}
              </button>
            </motion.div>
          </>
        )}
      </main>
    </div>
  );
}