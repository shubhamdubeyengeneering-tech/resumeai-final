# Resume-based coding interview challenges

- Added a Gemini-backed endpoint that extracts an uploaded resume and creates three coding challenges based only on its listed skills, technologies and projects.
- Each challenge includes evidence from the resume, prompt, input/output examples, constraints, hints, expected approach, complexity, and complete Python and JavaScript solutions.
- Added a resume upload and challenge selector to InterviewMate Coding Arena, with a Show solution action to load reference code into Monaco.
- Resume parsing is limited to PDF, DOCX, TXT, RTF and ODT with a 12 MB upload limit.
- Code execution remains disabled; users can inspect and edit solutions but need an isolated runner to execute submissions.
