# Mobility Tracker

A camera-based mobility tracker. Scan yourself with your webcam, get joint-angle
measurements, flagged limitations, a personalized stretch plan, and an AI assistant
that answers questions using research articles and your real scan data.
All camera processing happens in your browser. No images ever leave your device.

## Setup

### 1. Backend
    python3 -m venv venv
    source venv/bin/activate
    pip install -r requirements.txt

### 2. Gemini API key (for the AI chat)
    - Get a free key at aistudio.google.com (Get API key > Create API key)
    - Copy .env.example to a new file named .env
    - Paste your key after GEMINI_API_KEY=
    - Never commit .env. Without a key the app still runs; chat gives rule-based answers.

### 3. Run the backend
    uvicorn main:app --reload
    Wait for "Application startup complete" (first start loads the AI model, ~10 extra seconds).
    Test endpoints at http://localhost:8000/docs

### 4. Run the frontend
    python serve.py
    Open http://127.0.0.1:5500 in your browser.

## Project structure
    main.py          - FastAPI backend: signup/login, /recommend, /history, /chat
    rules.py         - healthy joint-angle ranges
    stretches.py     - joint-to-stretch mapping and plan builder
    dictionary.py    - researched normal range-of-motion values per joint
    backend/generate.py  - RAG system: retrieves research chunks, Gemini answers with citations
    backend/rag/     - article data, chroma_db vector database, and the scripts that built it
    js/, css/, *.html - frontend pages, scan flow, dashboard, chat widget

## Notes
    - app.db (accounts and scan history) is created automatically on first run
    - chroma_db is committed, so no embedding step is needed; to rebuild it:
      cd backend/rag/scripts, python wipe.py, python embed.py
