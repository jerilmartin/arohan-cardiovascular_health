import { HeartSimulationCanvas } from "@/components/simulation/HeartSimulationCanvas";

export default function SimulationPage() {
  return (
    <div className="page-stack">
      <div className="page-intro">
        <div><span className="section-kicker"><i/> SCENARIO EXPLORER</span><h1>See how the story<br/>can change.</h1><p>Explore conceptual cardiovascular states through a simple visual model.</p></div>
        <div className="page-ornament" aria-hidden="true"><span>♡</span></div>
      </div>
      <HeartSimulationCanvas />
    </div>
  );
}
