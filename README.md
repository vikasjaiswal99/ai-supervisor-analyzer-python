# AI Supervisor Feedback Analyzer (Python + FastAPI)

A full-stack web application that uses a **local LLM (Ollama · llama3.2)** to analyze supervisor feedback transcripts and generate structured performance insights.

---

## Tech Stack

| Layer     | Technology                        |
|-----------|-----------------------------------|
| Frontend  | React 18, CSS custom properties   |
| Backend   | Python 3.10+, FastAPI, Uvicorn    |
| HTTP Client | httpx (async)                   |
| AI Engine | Ollama (local), model: llama3.2   |

---

## Project Structure

```
/
├── backend/
│   ├── main.py              # FastAPI app entry point
│   ├── routes/
│   │   ├── __init__.py
│   │   └── analyze.py       # POST /analyze — Ollama integration
│   └── requirements.txt
│
├── frontend/
│   ├── public/index.html
│   ├── src/
│   │   ├── App.js
│   │   ├── App.css
│   │   ├── index.js
│   │   └── components/
│   │       ├── TranscriptInput.js
│   │       ├── ResultsPanel.js
│   │       ├── LoadingSpinner.js
│   │       └── ErrorBanner.js
│   └── package.json
│
└── README.md
```

---

## Setup Instructions

### 1. Install & Run Ollama

```bash
# macOS
brew install ollama

# Or download from https://ollama.com

# Pull the model (one-time, ~2GB)
ollama pull llama3.2

# Confirm it's running
curl http://localhost:11434/api/tags
```

---

### 2. Backend — FastAPI

```bash
cd backend

# Create virtual environment
python -m venv venv
source venv/bin/activate        # Windows: venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Run the server
uvicorn main:app --reload --port 3001
```

API will be available at `http://localhost:3001`  
Interactive docs at `http://localhost:3001/docs`

---

### 3. Frontend — React

```bash
cd frontend
npm install
npm start
# Opens http://localhost:3000
```

---

## API Endpoint

### `POST /analyze`

**Request:**
```json
{ "transcript": "The supervisor said..." }
```

**Response:**
```json
{
  "success": true,
  "result": {
    "evidence": [...],
    "score": { "value": 7, "justification": "..." },
    "kpi_mapping": [...],
    "gaps": [...],
    "followup_questions": [...]
  }
}
```

---

## Architecture

```
Browser (React :3000)
    │  POST /analyze { transcript }
    ▼
FastAPI (Uvicorn :3001)
    │  build_prompt(transcript)
    │  httpx async POST → Ollama
    ▼
Ollama (:11434) — llama3.2
    │  raw JSON text
    ▼
FastAPI extract_json()
    │  strip fences → JSON.parse → return
    ▼
Browser ← { success, result }
```

---

## Future Improvements

- [ ] Streaming responses via Server-Sent Events
- [ ] Model selector (llama3.2, mistral, etc.)
- [ ] Export results to PDF
- [ ] SQLite history of past evaluations
- [ ] Auth with API keys for team use
