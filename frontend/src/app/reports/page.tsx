import Link from "next/link";

export default function ReportsPage() {
  return (
    <div className="planned-page">
      <span className="eyebrow">FUTURE MODULE</span>
      <span className="planned-icon">▤</span>
      <h1>Patient reports</h1>
      <p>Risk summaries and patient-friendly explanations are not part of the current Sprint 1 demo. Model training and evaluation (HMS-17) remain To Do on the provided sprint snapshot.</p>
      <Link href="/dashboard" className="planned-link">Return to Sprint 1 overview <span>→</span></Link>
    </div>
  );
}
