
from fastapi import FastAPI, UploadFile, File, HTTPException

import os
import tempfile
import json

from app.database import engine, Base, SessionLocal
from app import models
from app.models import CVAnalysis
from app.cv_service import extract_text_from_pdf
from app.skills_extractor import extract_skills
from app.nlp_service import analyze_text

from app.job_matcher import match_job_description
from pydantic import BaseModel

from fastapi.middleware.cors import CORSMiddleware
from app.career_assistant import get_career_advice


# Create database tables
Base.metadata.create_all(bind=engine)


app = FastAPI(
    title="Smart CV Analyzer AI",
    description="AI-powered CV analysis and job matching API",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173",
                   "https://smart-cv-analyzer-ai.vercel.app",],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class JobMatchRequest(BaseModel):
    analysis_id: int
    job_description: str

class CareerAssistantRequest(BaseModel):
    analysis_id: int
    question: str

@app.get("/")
def home():
    return {
        "message": "Welcome to Smart CV Analyzer AI!",
        "status": "API is running successfully"
    }


@app.get("/database-status")
def database_status():
    return {
        "message": "Database connected successfully!",
        "database": "SQLite",
        "table": "cv_analyses"
    }


@app.post("/upload-cv")
async def upload_cv(file: UploadFile = File(...)):

    # Check PDF extension
    if not file.filename or not file.filename.lower().endswith(".pdf"):
        raise HTTPException(
            status_code=400,
            detail="Only PDF files are allowed."
        )

    # Read uploaded file (maximum 5 MB)
    content = await file.read(5 * 1024 * 1024 + 1)

    if len(content) > 5 * 1024 * 1024:
        raise HTTPException(
            status_code=413,
            detail="File is too large. Maximum size is 5 MB."
        )

    # Check PDF signature
    if not content.startswith(b"%PDF-"):
        raise HTTPException(
            status_code=400,
            detail="Invalid PDF file."
        )

    temp_path = None
    db = SessionLocal()

    try:
        # Create temporary PDF file
        with tempfile.NamedTemporaryFile(
            suffix=".pdf",
            delete=False
        ) as temp_file:
            temp_file.write(content)
            temp_path = temp_file.name

        # Step 1: Extract text
        extracted_text = extract_text_from_pdf(temp_path)

        if not extracted_text:
            raise HTTPException(
                status_code=422,
                detail="No readable text found in this PDF."
            )

        # Step 2: Detect language and analyze text
        nlp_result = analyze_text(extracted_text)

        # Step 3: Extract skills
        skills = extract_skills(extracted_text)

        # Step 4: Save all results in database
        new_analysis = CVAnalysis(
            filename=os.path.basename(file.filename),
            extracted_text=extracted_text,
            skills=json.dumps(skills, ensure_ascii=False),
            language=nlp_result["language"],
            nlp_analysis=json.dumps(nlp_result, ensure_ascii=False)
        )

        db.add(new_analysis)
        db.commit()
        db.refresh(new_analysis)

        # Step 5: Return analysis results
        return {
            "message": "CV uploaded and analyzed successfully!",
            "analysis_id": new_analysis.id,
            "filename": new_analysis.filename,
            "language": nlp_result["language"],
            "skills": skills,
            "nlp_analysis": nlp_result
        }

    except HTTPException:
        raise

    except Exception:
        db.rollback()
        raise HTTPException(
            status_code=500,
            detail="An error occurred while processing the PDF."
        )

    finally:
        db.close()

        if temp_path and os.path.exists(temp_path):
            os.remove(temp_path)

        await file.close()


@app.get("/analyses")
def get_analyses():

    db = SessionLocal()

    try:
        # Retrieve all CV analyses
        analyses = db.query(CVAnalysis).order_by(
            CVAnalysis.id.desc()
        ).all()

        results = []

        for analysis in analyses:
            results.append({
                "id": analysis.id,
                "filename": analysis.filename,
                "language": analysis.language,
                "skills": json.loads(analysis.skills) if analysis.skills else {},
                "nlp_analysis": json.loads(analysis.nlp_analysis) if analysis.nlp_analysis else {},
                "created_at": analysis.created_at
            })

        return {
            "total": len(results),
            "analyses": results
        }

    finally:
        db.close()


@app.get("/analyses/{analysis_id}")
def get_analysis(analysis_id: int):

    db = SessionLocal()

    try:
        analysis = db.query(CVAnalysis).filter(
            CVAnalysis.id == analysis_id
        ).first()

        if analysis is None:
            raise HTTPException(
                status_code=404,
                detail="CV analysis not found."
            )

        return {
            "id": analysis.id,
            "filename": analysis.filename,
            "language": analysis.language,
            "skills": json.loads(analysis.skills) if analysis.skills else {},
            "nlp_analysis": json.loads(analysis.nlp_analysis) if analysis.nlp_analysis else {},
            "created_at": analysis.created_at
        }

    finally:
        db.close()


@app.post("/match-job")
def match_job(request: JobMatchRequest):

    db = SessionLocal()

    try:
        # Find CV analysis in database
        analysis = db.query(CVAnalysis).filter(
            CVAnalysis.id == request.analysis_id
        ).first()

        if analysis is None:
            raise HTTPException(
                status_code=404,
                detail="CV analysis not found."
            )

        # Compare CV with job description
        result = match_job_description(
            analysis.extracted_text or "",
            request.job_description
        )

        return {
            "analysis_id": analysis.id,
            "filename": analysis.filename,
            "matching_result": result
        }

    finally:
        db.close()

#ajouter API de carrer assistant
@app.post("/career-assistant")
def career_assistant(request: CareerAssistantRequest):
    db = SessionLocal()
    try:
        analysis = db.query(CVAnalysis).filter(
            CVAnalysis.id == request.analysis_id
        ).first()

        if analysis is None:
            raise HTTPException(
                status_code=404,
                detail="CV analysis not found."
            )

        advice = get_career_advice(request.question, analysis)

        return {
            "analysis_id": analysis.id,
            "filename": analysis.filename,
            "question": request.question,
            "answer": advice
        }

    finally:
        db.close()