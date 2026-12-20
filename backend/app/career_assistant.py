
import json
import re


def get_cv_skills(analysis):
    """Extract skills saved in the CV analysis."""
    try:
        skills = json.loads(analysis.skills) if analysis.skills else {}
    except (json.JSONDecodeError, TypeError):
        skills = {}

    if isinstance(skills, dict):
        result = []
        for category_skills in skills.values():
            if isinstance(category_skills, list):
                result.extend(category_skills)
            elif isinstance(category_skills, str):
                result.append(category_skills)
        return sorted(set(str(skill).strip() for skill in result if skill))

    if isinstance(skills, list):
        return sorted(set(str(skill).strip() for skill in skills if skill))

    return []


def get_career_advice(question, analysis):
    """Generate CV-based career advice using simple NLP rules."""
    skills = get_cv_skills(analysis)
    normalized_question = re.sub(r"[^\w\s]", " ", question.lower())
    words = set(normalized_question.split())

    if not skills:
        return {
            "type": "no_skills",
            "message": "I couldn't identify skills in your CV. Please upload a readable CV."
        }

    # Skills and strengths
    if (
    words.intersection({"strongest", "strengths", "competencies", "best"})
    or (
        "skills" in words
        and not words.intersection({"learn", "missing", "develop", "study", "recommendations"})
    )
):
        return {
            "type": "strongest_skills",
            "message": "These are the skills identified in your CV:",
            "skills": skills
        }

    # Career suggestions
    if words.intersection({"job", "career", "position", "role", "work"}):
        careers = []

        skill_text = " ".join(skills).lower()

        if any(s in skill_text for s in ["python", "machine learning", "data science"]):
            careers.extend(["Data Analyst", "Junior Data Scientist"])

        if any(s in skill_text for s in ["react", "javascript", "html", "css"]):
            careers.append("Frontend Developer")

        if any(s in skill_text for s in ["sql", "mysql", "database"]):
            careers.append("Database Assistant")

        if not careers:
            careers = ["Junior IT Assistant", "Software Development Intern"]

        return {
            "type": "career_suggestions",
            "message": "Possible career paths based on your CV skills:",
            "careers": sorted(set(careers)),
            "your_skills": skills
        }

    # CV improvement
    if words.intersection({"improve", "improvement", "resume", "cv", "enhance"}):
        return {
            "type": "cv_improvement",
            "message": "Here are some suggestions to improve your CV:",
            "suggestions": [
                "Add measurable achievements to your projects and experience.",
                "Highlight technical skills relevant to your target position.",
                "Describe your contribution to each project.",
                "Include links to your GitHub and portfolio.",
                "Adapt your CV to each job application."
            ]
        }

    # Learning recommendations
    if words.intersection({"learn", "missing", "develop", "study", "recommendations"}):
        recommendations = []

        skill_text = " ".join(skills).lower()

        if "sql" not in skill_text and "mysql" not in skill_text:
            recommendations.append({
                "skill": "SQL",
                "reason": "Useful for querying and analyzing databases."
            })

        if "python" not in skill_text:
            recommendations.append({
                "skill": "Python",
                "reason": "Useful for automation, data analysis and AI."
            })

        if "machine learning" not in skill_text:
            recommendations.append({
                "skill": "Machine Learning",
                "reason": "Useful for building predictive models."
            })

        if "docker" not in skill_text:
            recommendations.append({
                "skill": "Docker",
                "reason": "Useful for packaging and deploying applications."
            })

        return {
            "type": "skill_recommendations",
            "message": "Skills you could consider developing:",
            "recommendations": recommendations
        }

    return {
        "type": "general",
        "message": "I am your AI Career Assistant. Ask me about your CV skills, career paths, learning recommendations or CV improvements.",
        "your_skills": skills
    }
