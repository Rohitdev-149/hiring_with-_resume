import pdfplumber
import docx
import os


def extract_text(file_path: str) -> str:
    """
    Extract text from PDF or DOCX resume
    """
    if not os.path.exists(file_path):
        raise FileNotFoundError("Resume file not found")

    text = ""

    # PDF
    if file_path.lower().endswith(".pdf"):
        with pdfplumber.open(file_path) as pdf:
            for page in pdf.pages:
                page_text = page.extract_text()
                if page_text:
                    text += page_text + "\n"

    # DOCX
    elif file_path.lower().endswith(".docx"):
        document = docx.Document(file_path)
        for para in document.paragraphs:
            text += para.text + "\n"

    else:
        raise ValueError("Unsupported file format")

    return text.strip()
