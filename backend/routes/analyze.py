import json
import re
import httpx
from fastapi import APIRouter, HTTPException
from pydantic import BaseModel

router = APIRouter()

# ─── Request Schema ────────────────────────────────────────────────────────────
class TranscriptRequest(BaseModel):
    transcript: str

# ─── Prompt Builder ────────────────────────────────────────────────────────────
def build_prompt(transcript: str) -> str:
    return f"""You are an expert performance analyst working with organizational behavior, employee evaluation, and business operations.

Your task is to analyze a supervisor feedback transcript about a Fellow (employee) and generate a structured evaluation.

IMPORTANT:
- Output MUST be strictly valid JSON
- Do NOT include any explanation, notes, or text outside JSON
- Use only information present in the transcript
- Do NOT hallucinate or assume missing details

----------------------------
TRANSCRIPT:
{transcript}
----------------------------

Analyze the transcript and return the output in the following JSON structure:

{{
  "evidence": [
    {{
      "quote": "exact quote from transcript",
      "type": "positive | negative | neutral",
      "dimension": "communication | ownership | execution | systems thinking | teamwork | reliability | problem solving | leadership"
    }}
  ],
  "score": {{
    "value": 7,
    "justification": "A concise paragraph explaining the score based on multiple evidence points from the transcript"
  }},
  "kpi_mapping": [
    "Only include KPIs clearly supported by the transcript from this list: Operational Efficiency, Team Productivity, Process Improvement, Accountability, Quality of Work, Communication Effectiveness, Problem Resolution, Time Management"
  ],
  "gaps": [
    "List important evaluation areas NOT mentioned in the transcript. Be specific."
  ],
  "followup_questions": [
    "3 to 5 specific, actionable questions to ask in the next supervisor call, targeting gaps identified above."
  ]
}}

RULES:
1. Extract 5-10 meaningful quotes directly from the transcript
2. Score must be an integer between 1 and 10 - avoid extremes unless strongly justified
3. Only include KPIs clearly supported by the transcript
4. Gaps = what is MISSING, not what is present
5. Follow-up questions must be practical and specific
6. Output ONLY valid JSON - no markdown, no backticks, no extra text

Now generate the response."""

# ─── JSON Extraction ───────────────────────────────────────────────────────────
def extract_json(raw: str) -> dict:
    # Strip markdown fences
    cleaned = re.sub(r"```json\s*", "", raw, flags=re.IGNORECASE)
    cleaned = re.sub(r"```", "", cleaned).strip()

    # Try direct parse
    try:
        return json.loads(cleaned)
    except json.JSONDecodeError:
        pass

    # Find outermost { ... } block
    start = cleaned.find("{")
    end = cleaned.rfind("}")
    if start != -1 and end != -1 and end > start:
        try:
            return json.loads(cleaned[start:end + 1])
        except json.JSONDecodeError:
            pass

    raise ValueError("Could not extract valid JSON from LLM response.")

# ─── POST /analyze ─────────────────────────────────────────────────────────────
@router.post("/analyze")
async def analyze(body: TranscriptRequest):
    if len(body.transcript.strip()) < 20:
        raise HTTPException(status_code=400, detail="Transcript is too short or missing.")

    prompt = build_prompt(body.transcript.strip())
    raw_response = ""

    try:
        async with httpx.AsyncClient(timeout=120.0) as client:
            ollama_res = await client.post(
                "http://localhost:11434/api/generate",
                json={
                    "model": "llama3.2",
                    "prompt": prompt,
                    "stream": False,
                    "options": {
                        "temperature": 0.2,
                        "num_predict": 2048,
                    },
                },
            )

        if ollama_res.status_code != 200:
            raise HTTPException(
                status_code=502,
                detail=f"Ollama error {ollama_res.status_code}: {ollama_res.text}",
            )

        ollama_data = ollama_res.json()
        raw_response = ollama_data.get("response", "")
        result = extract_json(raw_response)
        return {"success": True, "result": result}

    except ValueError as e:
        raise HTTPException(status_code=422, detail=str(e))
    except httpx.ConnectError:
        raise HTTPException(
            status_code=503,
            detail="Cannot connect to Ollama. Make sure it is running on http://localhost:11434",
        )
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
