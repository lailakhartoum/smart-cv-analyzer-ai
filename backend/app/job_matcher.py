
from app.skills_extractor import extract_skills


SKILL_ALIASES = {
    # Web Development
    "reactjs": "react",
    "react.js": "react",
    "node.js": "nodejs",

    # Machine Learning
    "apprentissage automatique": "machine learning",
    "apprentissage machine": "machine learning",
    "apprentissage profond": "deep learning",
    "apprentissage par renforcement": "reinforcement learning",

    # Data Science
    "analyse de données": "data analysis",
    "analyse des données": "data analysis",
    "data analytics": "data analysis",
    "science des données": "data science",
    "visualisation des données": "data visualization",
    "modélisation prédictive": "predictive modeling",
    "analyse statistique": "statistical analysis",

    # Artificial Intelligence
    "intelligence artificielle": "artificial intelligence",
    "ia": "artificial intelligence",

    # NLP
    "traitement automatique du langage naturel": "nlp",
    "natural language processing": "nlp",

    # Other
    "scikit-learn": "scikit-learn",
    "sklearn": "scikit-learn",
    "powerbi": "power bi",
    "github": "github",
    "résolution de problèmes": "problem solving",
    "travail en équipe": "teamwork",
    "esprit d'équipe": "teamwork",
    "gestion du temps": "time management",
    "capacité d'adaptation": "adaptation",
}


SKILL_RELATIONSHIPS = {
    "python": ["pandas", "numpy", "scikit-learn"],
    "data analysis": ["pandas", "numpy", "sql"],
    "machine learning": ["python", "scikit-learn", "tensorflow", "pytorch"],
    "deep learning": ["tensorflow", "pytorch"],
    "data science": ["python", "pandas", "numpy"],
    "artificial intelligence": ["machine learning", "deep learning", "nlp"],
}


def normalize_skill(skill: str) -> str:
    skill = skill.lower().strip()
    return SKILL_ALIASES.get(skill, skill)


def get_skills(skill_groups):
    return {
        normalize_skill(skill)
        for skills in skill_groups.values()
        for skill in skills
    }


def match_job_description(cv_text: str, job_description: str):

    cv_skills = extract_skills(cv_text)
    job_skills = extract_skills(job_description)

    cv_skill_list = get_skills(cv_skills)
    job_skill_list = get_skills(job_skills)

    matched_skills = sorted(cv_skill_list & job_skill_list)
    missing_skills = sorted(job_skill_list - cv_skill_list)

    matching_score = (
        round(len(matched_skills) / len(job_skill_list) * 100, 2)
        if job_skill_list else 0
    )

    related_skills = {}

    for skill in missing_skills:
        related = [
            required_skill
            for required_skill in SKILL_RELATIONSHIPS.get(skill, [])
            if required_skill in cv_skill_list
        ]

        if related:
            related_skills[skill] = related

    return {
        "matching_score": matching_score,
        "matched_skills": matched_skills,
        "missing_skills": missing_skills,
        "related_skills": related_skills,
        "cv_skills": sorted(cv_skill_list),
        "required_skills": sorted(job_skill_list),
    }
