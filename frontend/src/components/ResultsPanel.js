export default function ResultsPanel({ result }) {
  const { evidence = [], score = {}, kpi_mapping = [], gaps = [], followup_questions = [] } = result;

  return (
    <div className="results-panel">

      {/* ── Score ── */}
      <div className="result-card">
        <div className="card-header">
          <span className="card-icon">📊</span>
          <span className="card-title">Performance Score</span>
        </div>
        <div className="card-body">
          <div className="score-display">
            <div className="score-value">
              {score.value ?? "—"}<span>/10</span>
            </div>
            <div style={{ flex: 1 }}>
              <p className="score-justification">{score.justification}</p>
              <div className="score-bar-wrap">
                <div className="score-bar-track">
                  <div
                    className="score-bar-fill"
                    style={{ width: `${((score.value || 0) / 10) * 100}%` }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── Evidence ── */}
      <div className="result-card">
        <div className="card-header">
          <span className="card-icon">🔍</span>
          <span className="card-title">Extracted Evidence ({evidence.length})</span>
        </div>
        <div className="card-body">
          <div className="evidence-list">
            {evidence.map((e, i) => (
              <div className="evidence-item" key={i}>
                <span className={`evidence-type-badge badge-${e.type}`}>{e.type}</span>
                <div className="evidence-content">
                  <p className="evidence-quote">"{e.quote}"</p>
                  <p className="evidence-dimension">Dimension: {e.dimension}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── KPI Mapping ── */}
      <div className="result-card">
        <div className="card-header">
          <span className="card-icon">🎯</span>
          <span className="card-title">KPI Mapping</span>
        </div>
        <div className="card-body">
          <div className="kpi-grid">
            {kpi_mapping.map((kpi, i) => (
              <span className="kpi-chip" key={i}>{kpi}</span>
            ))}
          </div>
        </div>
      </div>

      {/* ── Gaps ── */}
      <div className="result-card">
        <div className="card-header">
          <span className="card-icon">⚠️</span>
          <span className="card-title">Evaluation Gaps</span>
        </div>
        <div className="card-body">
          <div className="item-list">
            {gaps.map((gap, i) => (
              <div className="item-row" key={i}>
                <span className="item-bullet bullet-gap">!</span>
                <span>{gap}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Follow-up Questions ── */}
      <div className="result-card">
        <div className="card-header">
          <span className="card-icon">💬</span>
          <span className="card-title">Follow-up Questions</span>
        </div>
        <div className="card-body">
          <div className="item-list">
            {followup_questions.map((q, i) => (
              <div className="item-row" key={i}>
                <span className="item-bullet bullet-follow">{i + 1}</span>
                <span>{q}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

    </div>
  );
}
