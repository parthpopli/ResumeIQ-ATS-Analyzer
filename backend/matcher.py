import os
import json
import requests

def ai_match(resume_text, jd_text):

    api_key = os.getenv("GROQ_API_KEY")

    url = "https://api.groq.com/openai/v1/chat/completions"

    headers = {
        "Content-Type": "application/json",
        "Authorization": f"Bearer {api_key}"
    }

    prompt = f"""
You are an ATS evaluator.

Analyze the resume against the job description.

Resume:
{resume_text}

Job Description:
{jd_text}

Return ONLY valid JSON:
{{
    "score": number,
    "missing_skills": [],
    "suggestions": []
}}
"""

    data = {
        "model": "openai/gpt-oss-120b",
        "messages": [
            {"role": "user", "content": prompt}
        ]
    }

    response = requests.post(url, headers=headers, json=data)

    try:
        return json.loads(response.json()["choices"][0]["message"]["content"])
    except:
        return {"error": response.json()}