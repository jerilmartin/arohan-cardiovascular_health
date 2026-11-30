import { DocumentUpload } from "@/components/patient/DocumentUpload";

export default function PatientPage() {
  return (
    <div className="page-stack">
      <div className="page-intro">
        <div><span className="eyebrow">SPRINT 1 · DOCUMENT WORKFLOW</span><h1>Patients &amp; documents</h1><p>Start with a report, extract its text, and review the result before any downstream processing.</p></div>
        <span className="sprint-tag">Prototype workspace</span>
      </div>
      <div className="patient-workspace-grid">
        <DocumentUpload />
        <aside className="info-card">
          <div className="info-icon">i</div>
          <h2>What this prototype does</h2>
          <ul>
            <li><span>01</span><div><strong>Accepts scanned files</strong><p>PDFs and common image formats up to 25 MB.</p></div></li>
            <li><span>02</span><div><strong>Extracts visible text</strong><p>OCR output is returned for human review.</p></div></li>
            <li><span>03</span><div><strong>Keeps interpretation separate</strong><p>No clinical values or diagnoses are inferred from the text.</p></div></li>
          </ul>
          <div className="info-callout"><strong>Demo data only</strong><p>Use synthetic or de-identified documents. Uploaded files are processed in memory and are not saved by this prototype.</p></div>
        </aside>
      </div>
    </div>
  );
}
