import os
import json
import fitz  # PyMuPDF
from fastapi import FastAPI
from pydantic import BaseModel
from typing import List
from groq import Groq
from dotenv import load_dotenv

load_dotenv()
app = FastAPI()
client = Groq(api_key=os.getenv("GROQ_API_KEY"))

class GradingRequest(BaseModel):
    question_paper_path: str
    answer_sheet_paths: List[str]

def extract_text_from_pdf(pdf_path):
    text = ""
    try:
        doc = fitz.open(pdf_path)
        for page in doc:
            text += page.get_text()
    except Exception as e:
        print(f"❌ Error reading {pdf_path}: {e}")
    return text

@app.get("/")
def read_root():
    return {"message": "🎯 Groq AI Worker ekdum Ready hai!"}

@app.post("/grade")
async def grade_papers(request: GradingRequest):
    print("📥 Grading start ho rahi hai...")
    qp_text = extract_text_from_pdf(request.question_paper_path)
    results = []
    
    for sheet_path in request.answer_sheet_paths:
        print(f"🔍 Checking sheet: {os.path.basename(sheet_path)}...")
        student_answer = extract_text_from_pdf(sheet_path)
        
        # NAYA DETAILED PROMPT
        prompt = f"""
        You are an expert, strict, but encouraging school examiner. 
        
        Question Paper:
        {qp_text}
        
        Student's Answer Sheet:
        {student_answer}
        
        Task: Evaluate the student's answer based strictly on the question paper. 
        Provide the result in pure JSON format exactly like this structure:
        {{
            "total_marks": <number out of 100>,
            "detailed_feedback": "<comprehensive evaluation of the answers>",
            "positive_points": "<what the student did well, strengths, correct concepts>",
            "improvements": "<where the student lost marks, missing points, and how to improve>"
        }}
        Do not output any markdown, explanations, or extra text. Only valid JSON.
        """
        
        try:
            response = client.chat.completions.create(
                messages=[{"role": "user", "content": prompt}],
                model="llama-3.3-70b-versatile",
                response_format={"type": "json_object"}
            )
            
            grade_data = json.loads(response.choices[0].message.content)
            
            results.append({
                "file": os.path.basename(sheet_path),
                "total_marks": grade_data.get("total_marks", 0),
                "detailed_feedback": grade_data.get("detailed_feedback", "No feedback generated."),
                "positive_points": grade_data.get("positive_points", "N/A"),
                "improvements": grade_data.get("improvements", "N/A")
            })
            print(f"✅ Checked! Marks: {grade_data.get('total_marks')}/100")
            
        except Exception as e:
            print(f"❌ Groq API error: {e}")
            results.append({
                "file": os.path.basename(sheet_path),
                "total_marks": 0,
                "detailed_feedback": "AI grading failed for this file.",
                "positive_points": "",
                "improvements": ""
            })
            
    print("📤 Result wapas Node.js ko bhej rahe hain...")
    return {"status": "success", "scores": results}