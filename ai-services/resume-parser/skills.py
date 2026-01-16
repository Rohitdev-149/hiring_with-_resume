import re
import spacy

nlp = spacy.load("en_core_web_sm")

SKILL_ALIASES = {
    "node.js": ["node", "nodejs", "node.js"],
    "express": ["express", "express.js"],
    "react": ["react", "reactjs", "react.js"],
    "mongodb": ["mongodb", "mongo"],
    "javascript": ["javascript", "js"],
    "jwt": ["jwt", "json web token"],
    "git": ["git", "github"],
    "docker": ["docker"],
    "aws": ["aws", "amazon web services"]
}


def normalize(text: str) -> str:
    text = text.lower()
    text = re.sub(r"[^a-z0-9.\s]", " ", text)
    return text


def extract_skills(text: str):
    text = normalize(text)
    found_skills = set()

    for skill, aliases in SKILL_ALIASES.items():
        for alias in aliases:
            if alias in text:
                found_skills.add(skill)

    return list(found_skills)
