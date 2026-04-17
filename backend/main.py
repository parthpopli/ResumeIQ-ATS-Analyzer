from dotenv import load_dotenv
load_dotenv("key.env")   
from fastapi import FastAPI, UploadFile, File, Form
from fastapi.middleware.cors import CORSMiddleware
import pdfplumber
from matcher import ai_match

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.post("/upload-resume")
async def upload_resume(file: UploadFile = File(...), jd_text: str = Form(...)):
    try:
        resume_text = ""

        with pdfplumber.open(file.file) as pdf:
            for page in pdf.pages:
                text = page.extract_text()
                if text:
                    resume_text += text + "\n"

        result = ai_match(resume_text, jd_text)

        return {"result": result}

    except Exception as e:
        return {"error": str(e)}