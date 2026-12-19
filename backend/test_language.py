
from app.language_detector import detect_language

french_text = """
Je développe des applications web avec Python.
"""

english_text = """
I develop web applications using Python.
"""

print("French:", detect_language(french_text))
print("English:", detect_language(english_text))
