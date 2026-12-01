# ResumeAI + InterviewMate — Unified AI Career Workspace

This project combines the ResumeAI career workspace and the InterviewMate AI practice app in one Vite + React frontend and one FastAPI backend.

## What's included

- ResumeAI: resume analysis, career workspace, account authentication, jobs/applications, profile/settings, multilingual AI chat and adaptive mock interviews.
- InterviewMate: interview question bank, voice-to-text practice, single-answer AI grading, coding arena/editor, revision queue and performance dashboard.
- Shared AI backend: both resume analysis and InterviewMate grading use the same server-side Gemini API key. No Ollama install is required for InterviewMate.
- Two integrated frontend entry points in one build: `/` (ResumeAI) and `/interviewmate.html` (InterviewMate). Each has navigation to the other.

## Requirements

- Node.js 20+ and npm
- Python 3.10+
- A Google Gemini API key

## 1. Configure the API key

Copy `.env.example` to `src/backend/.env` (or the project-root `.env`) and set your key:

```env
GEMINI_API_KEY=your_real_gemini_api_key
RESUMEAI_GEMINI_MODEL=gemini-3.8-flash
AUTH_SECRET_KEY=use_a_long_random_secret
```

Never paste the API key into frontend source code, commit it to Git, or share it publicly. The backend reads the key from the environment and never returns it from health endpoints.

## 2. Install frontend dependencies

From this project directory:

```bash
npm install
```

## 3. Install and start the backend

```bash
python -m venv .venv
# Windows PowerShell: .venv\\Scripts\\Activate.ps1
# macOS/Linux: source .venv/bin/activate
pip install -r requirements.txt
cd src/backend
uvicorn main:app --reload --host 127.0.0.1 --port 8000
```

The API runs at `http://127.0.0.1:8000`. Check `http://127.0.0.1:8000/ai-health` to confirm the Gemini key is configured, then use `POST /ai-health/test` to send a real test request.

## 4. Start the frontend

In a second terminal, from the project root:

```bash
npm run dev
```

Open the Vite URL (normally `http://localhost:5173`). Choose **InterviewMate** in the navigation to open the InterviewMate tools. Use its **ResumeAI** button to return.

## 5. Production build

```bash
npm run build
npm run preview
```

The build contains both frontend entry points and can be deployed as one static frontend with the FastAPI backend deployed separately. Configure `VITE_API_URL` to the deployed backend URL when hosting the frontend on a different origin.

## Important notes

- API keys belong only in backend environment variables. Do not put `GEMINI_API_KEY` in a `VITE_` variable.
- Browser speech recognition requires microphone permission and supported browser features (Chrome/Edge recommended).
- The InterviewMate coding editor is included, but code execution remains disabled for safety. Use an isolated Judge0/Piston-style sandbox if code execution is needed.
- InterviewMate's practice history is stored in that browser's local storage. ResumeAI account-backed features continue to use the existing backend database.
- Google OAuth, SMTP notifications, and Adzuna jobs remain optional and need their own environment variables.

## Resume-based coding challenges

Open **InterviewMate → Coding Arena**, upload a PDF, DOCX, TXT, RTF or ODT resume, and the Gemini backend will generate three coding challenges grounded in the technologies and projects actually mentioned in the resume. Each challenge includes its resume evidence, problem statement, examples, constraints, hint, expected approach, time/space complexity, and complete Python and JavaScript reference solutions. Use **Show solution** to load the reference code into the editor. Code execution is intentionally not enabled until an isolated sandbox runner is configured.

The feature uses `POST /api/interviewmate/coding-from-resume` and the same server-side `GEMINI_API_KEY` as the rest of ResumeAI.
