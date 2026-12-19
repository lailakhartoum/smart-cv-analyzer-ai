
import spacy

from app.language_detector import detect_language


# Load French and English models
nlp_models = {
    "fr": spacy.load("fr_core_news_sm"),
    "en": spacy.load("en_core_web_sm")
}


def analyze_text(text: str):
    # Detect the language
    language = detect_language(text)

    # Check whether the language is supported
    if language not in nlp_models:
        return {
            "language": language,
            "message": "Unsupported or unknown language",
            "tokens": []
        }

    # Select the appropriate language model
    nlp = nlp_models[language]

    # Process the text
    doc = nlp(text)

    results = []

    for token in doc:
        if not token.is_space and not token.is_punct:
            results.append({
                "word": token.text,
                "lemma": token.lemma_,
                "pos": token.pos_
            })

    return {
        "language": language,
        "tokens": results
    }
