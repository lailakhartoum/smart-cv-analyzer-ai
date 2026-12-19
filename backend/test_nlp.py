
from app.nlp_service import analyze_text

french_text = """
Je développe des applications web avec Python.
Je travaille avec les bases de données.
"""

english_text = """
I develop web applications using Python.
I work with databases.
"""

print("===== FRENCH ANALYSIS =====")
french_result = analyze_text(french_text)
print(french_result)

print("\n===== ENGLISH ANALYSIS =====")
english_result = analyze_text(english_text)
print(english_result)
