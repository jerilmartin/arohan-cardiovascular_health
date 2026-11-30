"use client";

import Link from "next/link";
import { useState } from "react";

type RawRecord = { id: string; systolic: number | null; sex: "F" | "M" };
type ProcessedRecord = RawRecord & { cleaned: number; scaled: number; encoded: string; note: string };

const sourceRows: RawRecord[] = [
  { id: "S-001", systolic: 126, sex: "F" },
  { id: "S-002", systolic: 350, sex: "M" },
  { id: "S-003", systolic: null, sex: "M" },
  { id: "S-004", systolic: 142, sex: "F" },
];

function transformSample(rows: RawRecord[]): ProcessedRecord[] {
  const valid = rows.map((row) => row.systolic).filter((value): value is number => value !== null && value >= 40 && value <= 300).sort((a, b) => a - b);
  const middle = Math.floor(valid.length / 2);
  const median = valid.length % 2 ? valid[middle] : (valid[middle - 1] + valid[middle]) / 2;
  const cleaned = rows.map((row) => row.systolic === null || row.systolic < 40 || row.systolic > 300 ? median : row.systolic);
  const mean = cleaned.reduce((total, value) => total + value, 0) / cleaned.length;
  const deviation = Math.sqrt(cleaned.reduce((total, value) => total + (value - mean) ** 2, 0) / cleaned.length) || 1;
  return rows.map((row, index) => ({
    ...row,
    cleaned: cleaned[index],
    scaled: (cleaned[index] - mean) / deviation,
    encoded: row.sex === "F" ? "1 / 0" : "0 / 1",
    note: row.systolic === null ? "Missing · median imputed" : row.systolic < 40 || row.systolic > 300 ? "Outside range · median imputed" : "Within range",
  }));
}

function exportCsv(rows: ProcessedRecord[]) {
  const header = "sample_id,raw_sbp,cleaned_sbp,standardized_sbp,sex_f,sex_m,processing_note";
  const body = rows.map((row) => [row.id, row.systolic ?? "", row.cleaned, row.scaled.toFixed(2), row.sex === "F" ? 1 : 0, row.sex === "M" ? 1 : 0, `"${row.note}"`].join(","));
  const url = URL.createObjectURL(new Blob([[header, ...body].join("\n")], { type: "text/csv;charset=utf-8" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = "arohan-synthetic-preprocessing-preview.csv";
  link.click();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function HeartBlueprint() {
  return (
    <div className="hero-visual">
      <div className="blueprint-grid" />
      <span className="blueprint-label label-top">SIGNAL / 01</span>
      <span className="blueprint-label label-side">CARDIOVASCULAR SYSTEM</span>
      <svg className="heart-illustration" viewBox="0 0 520 430" role="img" aria-label="Technical illustration of a heart and pulse signal">
        <defs>
          <linearGradient id="heart-fill" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stopColor="#f2f7ff"/><stop offset="1" stopColor="#fff"/></linearGradient>
          <filter id="heart-shadow" x="-30%" y="-30%" width="160%" height="160%"><feDropShadow dx="0" dy="14" stdDeviation="14" floodColor="#244fe7" floodOpacity=".12"/></filter>
        </defs>
        <g className="diagram-guides" fill="none" stroke="#b7c9ff" strokeWidth="1">
          <circle cx="268" cy="214" r="150"/><circle cx="268" cy="214" r="122" strokeDasharray="2 7"/>
          <path d="M48 214h436M268 30v368M89 83l358 262M89 345 447 83" strokeOpacity=".5"/>
        </g>
        <g className="diagram-nodes" fill="#fff" stroke="#2958f4" strokeWidth="2"><circle cx="268" cy="64" r="5"/><circle cx="421" cy="214" r="5"/><circle cx="268" cy="364" r="5"/><circle cx="115" cy="214" r="5"/><circle cx="156" cy="103" r="4" stroke="#e656a6"/><circle cx="380" cy="325" r="4" stroke="#e656a6"/></g>
        <g filter="url(#heart-shadow)">
          <path className="heart-shape" d="M269 315c-17-16-87-69-97-123-10-52 24-89 66-79 17 4 27 17 34 30 8-16 23-28 42-30 44-4 72 31 62 76-11 52-76 104-107 126Z" fill="url(#heart-fill)" stroke="#2455ed" strokeWidth="3"/>
          <path d="M265 143c-10-23-5-47 12-62 17-15 42-15 55-1 13 13 10 33-3 47M269 146c-20-28-18-55-1-72M307 122c10-26 31-37 53-29 21 8 28 27 21 48" fill="none" stroke="#2455ed" strokeWidth="8" strokeLinecap="round"/>
          <path d="M266 153c-5 28 1 46 12 59 9 17 8 44-5 73M308 146c-3 28-12 47-26 63M239 169c19 2 35 13 42 31 13-13 31-17 47-15" fill="none" stroke="#6c8af6" strokeWidth="2"/>
          <path d="M282 196c5-14 22-19 31-8 7 9 2 21-8 30l-18 16-13-19c-8-12-4-24 8-26Z" fill="#f7a8d0" stroke="#df5a9d" strokeWidth="2"/>
        </g>
        <path className="pulse-line" d="M47 280h93l20-1 14-21 15 52 18-92 19 62h54l16-20 12 20h165" fill="none" stroke="#e253a4" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
        <g className="diagram-callout"><path d="M344 105h62" stroke="#8ca5fa"/><circle cx="344" cy="105" r="3" fill="#e253a4"/><text x="412" y="109">FLOW</text><path d="M170 329h-44" stroke="#8ca5fa"/><circle cx="170" cy="329" r="3" fill="#2958f4"/><text x="77" y="333">SIGNAL</text></g>
      </svg>
      <div className="visual-note"><span className="visual-note-pulse"/><span><strong>Connected clinical data</strong><small>Measurements · documents · insights</small></span><span className="visual-note-arrow">↗</span></div>
      <span className="pink-marker marker-one"/><span className="pink-marker marker-two"/>
    </div>
  );
}

export function ClinicalOverview() {
  const [rows, setRows] = useState<ProcessedRecord[]>(() => transformSample(sourceRows));
  const [running, setRunning] = useState(false);
  const [lastUpdated, setLastUpdated] = useState("Ready to preview");

  async function runPipeline() {
    if (running) return;
    setRunning(true);
    setLastUpdated("Checking ranges and transforming sample…");
    await new Promise((resolve) => window.setTimeout(resolve, 520));
    setRows(transformSample(sourceRows));
    setLastUpdated(`Updated just now · ${sourceRows.length} synthetic rows`);
    setRunning(false);
  }

  return (
    <div className="dashboard-page">
      <section className="hero-layout">
        <HeartBlueprint />
        <div className="hero-copy">
          <span className="hero-kicker"><i/> CARDIOVASCULAR INTELLIGENCE</span>
          <h1>Biology meets <span>clarity.</span></h1>
          <p>Bring clinical measurements and documents into one thoughtful workspace. Prepare data, review extracted text, and explore cardiovascular concepts.</p>
          <div className="hero-actions"><Link className="button-primary" href="/patient">Upload a document <span>↗</span></Link><Link className="text-link" href="/simulation">Explore scenarios <span>⊙</span></Link></div>
          <div className="hero-caption"><span className="caption-line"/>A clearer view of cardiovascular data</div>
        </div>
      </section>

      <section className="overview-strip" aria-label="Workspace overview">
        <article className="overview-stat"><span className="stat-index">01</span><div><strong>Data preparation</strong><p>Missing values · range checks · features</p></div><span className="stat-icon">↗</span></article>
        <article className="overview-stat"><span className="stat-index">02</span><div><strong>Document extraction</strong><p>PDF and image text review</p></div><span className="stat-icon">⌁</span></article>
        <article className="overview-stat"><span className="stat-index">03</span><div><strong>Clinical context</strong><p>Designed for explainable workflows</p></div><span className="stat-icon">＋</span></article>
      </section>

      <section className="pipeline-section" aria-labelledby="pipeline-title">
        <div className="section-heading pipeline-heading">
          <div><span className="section-kicker"><i/> DATA PREPARATION / PREVIEW</span><h2 id="pipeline-title">From raw values to a clean feature set</h2><p>Explore how a small synthetic sample moves through the preprocessing steps.</p></div>
          <div className="pipeline-actions"><button className="button-outline" type="button" onClick={() => exportCsv(rows)}>Download CSV <span>↓</span></button><button className="button-primary" type="button" onClick={runPipeline} disabled={running}>{running ? <><span className="button-spinner"/> Processing</> : <>Run example <span>→</span></>}</button></div>
        </div>

        <div className={`pipeline-card${running ? " is-running" : ""}`}>
          <div className="pipeline-card-top"><div className="pipeline-status"><span className="live-dot"/><strong>{lastUpdated}</strong></div><span className="sample-label">SYNTHETIC EXAMPLE</span></div>
          <div className="pipeline-flow">
            <div className="flow-node"><span className="flow-num">01</span><span><strong>Validate ranges</strong><small>SBP range · 40–300 mmHg</small></span><span className="flow-result">1 corrected</span></div>
            <span className="flow-connector"><i/></span>
            <div className="flow-node"><span className="flow-num">02</span><span><strong>Impute missing</strong><small>Median strategy</small></span><span className="flow-result">2 filled</span></div>
            <span className="flow-connector"><i/></span>
            <div className="flow-node"><span className="flow-num">03</span><span><strong>Encode &amp; scale</strong><small>One-hot · standard scale</small></span><span className="flow-result">Complete</span></div>
          </div>
          <div className="table-heading"><span>TRANSFORMED SAMPLE</span><span>SBP · mmHg before scaling</span></div>
          <div className="table-scroll"><table className="data-table"><thead><tr><th>Sample row</th><th>Raw SBP</th><th>Cleaned</th><th>Scaled</th><th>Sex F / M</th><th>Processing note</th></tr></thead>
            <tbody>{rows.map((row) => <tr key={row.id}><td className="row-id">{row.id}</td><td>{row.systolic ?? "—"}</td><td className={row.note === "Within range" ? "" : "value-imputed"}>{row.cleaned}</td><td className="scaled-value">{row.scaled > 0 ? "+" : ""}{row.scaled.toFixed(2)}</td><td><span className="encoded-chip">{row.encoded}</span></td><td><span className={`row-note${row.note === "Within range" ? " note-valid" : " note-cleaned"}`}>{row.note}</span></td></tr>)}</tbody>
          </table></div>
          <div className="table-summary"><span><i>✓</i><strong>0 missing values</strong> in the transformed preview</span><span>Invalid SBP is marked missing before imputation; rows are retained.</span></div>
        </div>
        <p className="clinical-caveat">Synthetic illustration only. This preview is not patient data, a risk score, or medical advice.</p>
      </section>

      <section className="bottom-cta"><div><span className="section-kicker"><i/> DOCUMENT WORKFLOW</span><h2>Have a report to review?</h2><p>Extract text from a PDF or image and check the result before using it.</p></div><Link href="/patient" className="button-primary">Open document workspace <span>↗</span></Link><span className="cta-orbit orbit-a"/><span className="cta-orbit orbit-b"/></section>
    </div>
  );
}
