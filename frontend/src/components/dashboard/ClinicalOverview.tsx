const exampleRows = [
  { id: "S-001", source: "126", cleaned: "126", scaled: "−1.41", sex: "1 / 0", note: "Valid" },
  { id: "S-002", source: "350", cleaned: "134", scaled: "0.00", sex: "0 / 1", note: "Out of range → median" },
  { id: "S-003", source: "—", cleaned: "134", scaled: "0.00", sex: "0 / 1", note: "Missing → median" },
  { id: "S-004", source: "142", cleaned: "142", scaled: "+1.41", sex: "1 / 0", note: "Valid" },
];

export function ClinicalOverview() {
  return (
    <div className="page-stack">
      <div className="page-intro dashboard-intro">
        <div><span className="eyebrow">HMS SPRINT 1 · PROJECT SNAPSHOT</span><h1>Clinical overview</h1><p>A working view of the Sprint 1 foundation: data preparation, document intake, and the app shell.</p></div>
        <span className="sprint-tag"><span className="tag-dot" />Sprint 1 · 29 Nov – 13 Dec</span>
      </div>

      <section className="overview-banner">
        <div className="banner-copy"><span className="banner-label"><span />SPRINT 1 DEMO</span><h2>Build the foundation for trustworthy cardiovascular data.</h2><p>Review the preprocessing walkthrough or upload a sample document to see OCR text extraction.</p><a href="/patient" className="banner-link">Open document workflow <span>→</span></a></div>
        <div className="banner-art" aria-hidden="true"><div className="art-ring ring-one"/><div className="art-ring ring-two"/><div className="art-heart">♥</div><div className="art-pulse"/></div>
      </section>

      <section className="metric-grid" aria-label="Sprint 1 work areas">
        <article className="metric-card"><div className="metric-top"><span className="metric-icon icon-blue">↗</span><span className="metric-status status-progress">In progress</span></div><p className="metric-label">HMS-13 · App foundation</p><strong className="metric-value metric-text">Navigation &amp; layout</strong><p className="metric-caption">Shared workspace shell for the prototype</p></article>
        <article className="metric-card"><div className="metric-top"><span className="metric-icon icon-teal">⌁</span><span className="metric-status status-review">In review</span></div><p className="metric-label">HMS-15 · Data preparation</p><strong className="metric-value metric-text">Preprocessing pipeline</strong><p className="metric-caption">Imputation · encoding · scaling</p></article>
        <article className="metric-card"><div className="metric-top"><span className="metric-icon icon-violet">▧</span><span className="metric-status status-todo">Sprint item</span></div><p className="metric-label">HMS-22 · Document intake</p><strong className="metric-value metric-text">OCR text extraction</strong><p className="metric-caption">Scanned PDFs and images</p></article>
      </section>

      <section className="content-card pipeline-card">
        <div className="section-heading">
          <div><span className="eyebrow">HMS-15 · PREPROCESSING PREVIEW</span><h2>From raw values to model-ready features</h2><p>A small synthetic example showing the cleaning steps.</p></div>
          <span className="synthetic-badge">Illustrative · synthetic data</span>
        </div>
        <div className="pipeline-steps">
          <div className="pipeline-step"><span className="step-number">01</span><div><strong>Range check</strong><small>SBP must be 40–300 mmHg</small></div><span className="step-state">1 flagged</span></div>
          <span className="step-arrow">→</span>
          <div className="pipeline-step"><span className="step-number">02</span><div><strong>Median impute</strong><small>Fill missing SBP values</small></div><span className="step-state">2 filled</span></div>
          <span className="step-arrow">→</span>
          <div className="pipeline-step"><span className="step-number">03</span><div><strong>Encode &amp; scale</strong><small>One-hot sex · standardize SBP</small></div><span className="step-state">Ready</span></div>
        </div>

        <div className="table-wrap">
          <table className="data-table">
            <thead><tr><th>Sample row</th><th>Raw SBP</th><th>Cleaned SBP</th><th>Scaled SBP</th><th>Sex (F / M)</th><th>Cleaning note</th></tr></thead>
            <tbody>{exampleRows.map((row) => <tr key={row.id}><td className="row-id">{row.id}</td><td>{row.source}</td><td className={row.source === "350" || row.source === "—" ? "value-imputed" : ""}>{row.cleaned}</td><td>{row.scaled}</td><td><span className="encoded-chip">{row.sex}</span></td><td><span className={`row-note${row.note === "Valid" ? " note-valid" : " note-cleaned"}`}>{row.note}</span></td></tr>)}</tbody>
          </table>
        </div>
        <div className="table-summary"><span><i className="summary-check">✓</i><strong>0 null values</strong> in this example output</span><span>Rows with out-of-range values are flagged for imputation, not silently discarded.</span></div>
        <p className="clinical-caveat">Illustrative preprocessing example only. It is not patient data, a risk score, or a clinical recommendation.</p>
      </section>

      <section className="bottom-grid">
        <article className="content-card progress-card">
          <div className="section-heading"><div><span className="eyebrow">SPRINT 1 PLAN</span><h2>Foundation milestones</h2></div><span className="subtle-link">From the sprint board</span></div>
          <div className="milestone-list">
            <div className="milestone-row"><span className="milestone-check done">✓</span><span><strong>Requirements &amp; prediction parameters</strong><small>HMS-11 · Done</small></span><span className="milestone-status done-label">Done</span></div>
            <div className="milestone-row"><span className="milestone-check done">✓</span><span><strong>Dataset sourcing &amp; exploratory analysis</strong><small>HMS-14 · Done</small></span><span className="milestone-status done-label">Done</span></div>
            <div className="milestone-row"><span className="milestone-check active">↗</span><span><strong>Development setup &amp; frontend shell</strong><small>HMS-13 · In Progress</small></span><span className="milestone-status active-label">Active</span></div>
            <div className="milestone-row"><span className="milestone-check active">⌁</span><span><strong>Cleaning, imputation &amp; feature transformation</strong><small>HMS-15 · In Review</small></span><span className="milestone-status active-label">Review</span></div>
          </div>
        </article>
        <article className="content-card next-card">
          <div className="section-heading"><div><span className="eyebrow">SPRINT BOARD SNAPSHOT</span><h2>Other Sprint 1 work items</h2></div><span className="next-icon">↗</span></div>
          <p>These were marked To Do in the supplied screenshot. The OCR starter flow is included in this demo; confirm its status with the team board.</p>
          <div className="next-item"><span>HMS-12</span><strong>Architecture, schema &amp; patient models</strong><em>To Do</em></div>
          <div className="next-item"><span>HMS-17</span><strong>Train, evaluate &amp; benchmark models</strong><em>To Do</em></div>
          <div className="next-item"><span>HMS-20</span><strong>Validate model inference edge cases</strong><em>To Do</em></div>
          <div className="next-item"><span>HMS-22</span><strong>OCR and document text extraction</strong><em>To Do</em></div>
        </article>
      </section>
    </div>
  );
}
