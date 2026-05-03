export default function TranscriptInput({ value, onChange, onSubmit, loading }) {
  return (
    <section className="input-section">
      <label className="input-label" htmlFor="transcript">
        Supervisor Feedback Transcript
      </label>
      <textarea
        id="transcript"
        className="transcript-textarea"
        placeholder="Paste the supervisor's feedback transcript here…"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        disabled={loading}
        rows={10}
      />
      <div style={{ display: "flex", alignItems: "center", gap: "16px", flexWrap: "wrap" }}>
        <button
          className="run-btn"
          onClick={onSubmit}
          disabled={loading || !value.trim()}
        >
          {loading ? "Analyzing…" : "⚡ Run Analysis"}
        </button>
        <span style={{ fontSize: "12px", color: "var(--muted)", fontFamily: "var(--mono)" }}>
          {value.trim().split(/\s+/).filter(Boolean).length} words
        </span>
      </div>
      <div className="ai-notice">
        <span className="notice-icon">⚠</span>
        <span>
          <strong>Human-in-the-Loop:</strong> AI-generated output. Please review all findings carefully before finalizing any decisions.
        </span>
      </div>
    </section>
  );
}
