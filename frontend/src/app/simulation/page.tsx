import Link from "next/link";

export default function SimulationPage() {
  return (
    <div className="planned-page">
      <span className="eyebrow">FUTURE MODULE</span>
      <span className="planned-icon">♡</span>
      <h1>Cardiovascular simulation</h1>
      <p>Scenario-based progression is outside the Sprint 1 work items shown on the provided board. This prototype keeps simulated scenarios separate from patient measurements.</p>
      <Link href="/dashboard" className="planned-link">Return to Sprint 1 overview <span>→</span></Link>
    </div>
  );
}
