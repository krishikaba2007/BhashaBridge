# BhashaBridge – Learn Without Language Barriers

**BhashaBridge** is an AI-powered multilingual learning ecosystem designed to make education more accessible by helping students understand learning materials in their preferred language.

## Project Overview

Students can upload learning materials, understand concepts, generate notes and quizzes, and track their learning progress through one platform.

## Supported Languages

- English
- Gujarati
- Hindi

## Key Features

1. AI Learning Assistant
2. Lecture to Notes
3. Photo to Learning
4. PDF Upload and Text Extraction
5. AI-Powered Explanations
6. AI Quiz Generator
7. Smart Study Planner
8. Student Progress Tracker
9. Multilingual Text-to-Speech

## Technology Stack

- Python
- Flask
- HTML5
- CSS3
- JavaScript
- Google Gemini API
- Sarvam AI
- PyMuPDF

## Project Structure

```text
BhashaBridge/
├── static/
│   ├── css/
│   └── js/
├── templates/
│   └── index.html
├── app.py
├── requirements.txt
├── .gitignore
└── README.md
```

## Installation and Setup

1. Clone the repository.
2. Create and activate a Python virtual environment.
3. Install the required packages:

```bash
pip install -r requirements.txt
```

4. Create a `.env` file in the main project folder and add your API keys:

```text
GEMINI_API_KEY=your_gemini_api_key
SARVAM_API_KEY=your_sarvam_api_key
```

5. Start the Flask application:

```bash
python app.py
```

6. Open `http://127.0.0.1:5000` in your browser.

## Security

- Keep API keys private.
- Never upload the `.env` file to GitHub.
- Do not upload your virtual environment folder.

## Project Goal

To reduce language barriers in education and help students learn more effectively through AI-powered multilingual tools.