from matcher import match

resume = "I know Python and machine learning"
jd = "Looking for Python, machine learning, SQL, AWS"

score, missing, categories = match(resume, jd)

print("Score:", score)
print("Missing:", missing)