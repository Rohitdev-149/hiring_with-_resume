from fastapi import FastAPI
from pydantic import BaseModel

from parser import extract_text
from skills import extract_skills

app = FastAPI()


class ResumeRequest(BaseModel):
    file_path: str


@app.post("/parse-resume")
def parse_resume(data: ResumeRequest):
    text = extract_text(data.file_path)
    skills = extract_skills(text)

    return {
        "skills": skills,
        "parsed_text_preview": text[:2000]
    }
