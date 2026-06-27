# 🚀 RepoLens – AI-Powered GitHub Repository Intelligence Platform

### 🌐 Live Demo

**https://main.dzt9ggg3cjbmg.amplifyapp.com/**

---

## 📖 Overview

RepoLens is an AI-powered GitHub repository analysis platform that helps developers understand unfamiliar codebases in seconds.

Simply paste the URL of any **public GitHub repository**, and RepoLens will automatically analyze the project to provide:

* 📦 Project Type Detection
* 💻 Tech Stack Detection
* 📍 Start Here Recommendations
* ⭐ Repository Health Score
* 🏗 Architecture Overview
* 🤖 AI-Generated Onboarding Guide
* 💬 Ask AI Questions About the Repository

The goal of RepoLens is to reduce developer onboarding time by transforming a repository into an easy-to-understand overview.

---

# ✨ Features

* 🔍 Analyze any public GitHub repository
* ⚙️ Automatically detect technologies used
* 📂 Recommend important files to start with
* ⭐ Repository Health Score based on best practices
* 🏗 Visual architecture representation
* 🤖 AI-generated project summary
* 💬 Ask repository-specific questions using AI
* ⚡ Fast and responsive React interface

---

# 🛠 Tech Stack

## Frontend

* React
* TypeScript
* Vite
* Tailwind CSS
* Axios

## Backend

* Python
* FastAPI
* Uvicorn
* Pydantic
* Groq AI API
* Git

---

# 📂 Project Structure

```text
RepoLens
│
├── frontend
│   ├── src
│   │   ├── components
│   │   │   ├── Hero.tsx
│   │   │   ├── SearchBar.tsx
│   │   │   ├── StartHere.tsx
│   │   │   ├── RepoScore.tsx
│   │   │   ├── Architecture.tsx
│   │   │   └── AskRepo.tsx
│   │   │
│   │   ├── App.tsx
│   │   └── main.tsx
│   │
│   └── package.json
│
├── backend
│   ├── app
│   │   ├── api
│   │   │   ├── analyze.py
│   │   │   └── ask.py
│   │   │
│   │   ├── services
│   │   │   ├── github_service.py
│   │   │   └── ai_services.py
│   │   │
│   │   ├── schemas
│   │   └── main.py
│   │
│   └── requirements.txt
│
└── README.md
```

---

# ⚙️ How It Works

1. User enters a public GitHub repository URL.
2. The React frontend sends the URL to the FastAPI backend.
3. The backend clones the repository temporarily.
4. RepoLens scans the repository and detects:

   * Project Type
   * Tech Stack
   * Important Files
   * Repository Health
   * Architecture
5. The project context is sent to Groq AI.
6. AI generates an onboarding guide and answers repository-specific questions.
7. The frontend displays all results in an interactive dashboard.

---

# 🚀 Deployment

### Frontend

* **AWS Amplify**

### Backend

* **Render**

---

# 💡 Future Improvements

* GitHub OAuth for private repositories
* Repository history
* Interactive architecture diagrams
* Repository comparison
* AI-powered code search
* Export analysis as PDF

---

# 👨‍💻 Author

**Parth Popli**

If you found this project interesting, feel free to ⭐ the repository or connect with me on LinkedIn.

Happy Coding! 🚀

