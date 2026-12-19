
from app.skills_extractor import extract_skills

cv_french = """
Développement avec Python et Java.
Compétences en apprentissage automatique,
analyse de données et intelligence artificielle.
Base de données MySQL.
Travail en équipe et autonomie.
"""

cv_english = """
Python developer with Machine Learning,
Data Analysis and Artificial Intelligence skills.
Experience with React, SQL and Git.
"""

print("===== FRENCH CV =====")
print(extract_skills(cv_french))

print("\n===== ENGLISH CV =====")
print(extract_skills(cv_english))
