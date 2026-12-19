
from langdetect import detect, LangDetectException


def detect_language(text: str):
    try:
        language = detect(text)

        if language in ["fr", "en"]:
            return language

        return "unsupported"

    except LangDetectException:
        return "unknown"
