import { useState } from "react";
import TranscriptInput from "./components/TranscriptInput";
import ResultsPanel from "./components/ResultsPanel";
import LoadingSpinner from "./components/LoadingSpinner";
import ErrorBanner from "./components/ErrorBanner";
import "./App.css";

export default function App() {
  const [transcript, setTranscript] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleAnalyze = async () => {
    if (!transcript.trim()) {
      setError("Please paste a transcript before running analysis.");
      return;
    }
    setError(null);
    setResult(null);
    setLoading(true);

    try {
      const res = await fetch("http://localhost:3001/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ transcript }),
      });
      const data = await res.json();

      if (!res.ok || !data.success) {
        throw new Error(data.error || "Analysis failed.");
      }
      setResult(data.result);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-inner">
          <div className="logo-mark">⬡</div>
          <div>
            <h1>Supervisor Feedback Analyzer</h1>
            <p className="subtitle">AI-powered performance insight engine</p>
          </div>
        </div>
      </header>

      <main className="app-main">
        <TranscriptInput
          value={transcript}
          onChange={setTranscript}
          onSubmit={handleAnalyze}
          loading={loading}
        />

        {error && <ErrorBanner message={error} onDismiss={() => setError(null)} />}
        {loading && <LoadingSpinner />}
        {result && <ResultsPanel result={result} />}
      </main>

      <footer className="app-footer">
        <span>Built with Ollama · llama3.2 · Local inference</span>
      </footer>
    </div>
  );
}
