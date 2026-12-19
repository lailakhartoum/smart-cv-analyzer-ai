
from app.job_matcher import match_job_description

cv_text = """
Développement avec Python et Java.
Compétences en apprentissage automatique,
analyse de données et intelligence artificielle.
Base de données MySQL.
"""

job_description = """
We are looking for a developer with Python,
Machine Learning, Data Analysis,
Artificial Intelligence and SQL skills.
"""

result = match_job_description(cv_text, job_description)

print(result)
