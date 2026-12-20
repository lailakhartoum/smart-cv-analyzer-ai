
import re
import unicodedata


SKILLS = {
    "Programming": [
        "python", "java", "javascript", "c++", "c",
        "php", "kotlin"
    ],

    "Web Development": [
        "html", "html5", "css", "css3",
        "react", "reactjs", "react.js",
        "laravel", "node.js", "nodejs",
        "tailwind css", "wordpress"
    ],

    "Database": [
        "sql", "mysql", "sqlite", "oracle",
        "sql server", "postgresql", "mongodb"
    ],

    "AI & Data Science": [
        "machine learning", "deep learning",
        "data analysis", "data science", "nlp",
        "tensorflow", "scikit-learn", "keras",
        "pandas", "numpy", "pytorch",
        "computer vision", "reinforcement learning",
        "mlops", "big data", "hadoop",
        "apache spark", "opencv",
        "data visualization", "predictive modeling"
    ],

    "Cloud & DevOps": [
        "docker", "kubernetes", "aws",
        "microsoft azure", "azure", "google cloud",
        "jenkins", "terraform"
    ],

    "Tools": [
        "git", "github", "jupyter notebook",
        "vs code", "visual studio code",
        "figma", "android studio", "power bi",
        "tableau", "scala", "r programming"
    ],

    "Soft Skills": [
        "communication", "autonomie",
        "organisation", "adaptation",
        "travail en équipe", "teamwork",
        "problem solving", "résolution de problèmes"
    ]
}


def normalize_text(text: str) -> str:
    text = unicodedata.normalize("NFKC", text)
    text = text.lower()
    text = re.sub(r"\s+", " ", text)
    return text.strip()


def extract_skills(text: str):
    if not text or not isinstance(text, str):
        return {}

    normalized_text = normalize_text(text)
    extracted_skills = {}

    for category, skills in SKILLS.items():
        found = []

        for skill in skills:
            normalized_skill = normalize_text(skill)

            pattern = (
                r"(?<![a-zA-Z0-9_])"
                + re.escape(normalized_skill)
                + r"(?![a-zA-Z0-9_])"
            )

            if re.search(pattern, normalized_text):
                found.append(skill)

        if found:
            extracted_skills[category] = found

    return extracted_skills
