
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
        "artificial intelligence",
        "intelligence artificielle",
        "ai", "ia",
        "machine learning",
        "apprentissage automatique",
        "apprentissage machine",
        "deep learning",
        "apprentissage profond",
        "data analysis",
        "analyse de données",
        "analyse des données",
        "data analytics",
        "data science",
        "science des données",
        "nlp",
        "traitement automatique du langage naturel",
        "natural language processing",
        "tensorflow", "scikit-learn", "keras",
        "pandas", "numpy", "pytorch",
        "computer vision",
        "vision par ordinateur",
        "reinforcement learning",
        "apprentissage par renforcement",
        "mlops", "big data", "hadoop",
        "apache spark", "opencv",
        "data visualization",
        "visualisation des données",
        "predictive modeling",
        "modélisation prédictive",
        "statistical analysis",
        "analyse statistique"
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
        "problem solving",
        "résolution de problèmes",
        "gestion du temps",
        "time management",
        "esprit d'équipe",
        "capacité d'adaptation"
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
