"use client";

import { useState } from "react";

const scenarios = [
  { id: "healthy", name: "Healthy baseline", summary: "A reference illustration with open vessel pathways and a steady conceptual flow.", status: "REFERENCE STATE" },
  { id: "cad", name: "Coronary artery disease", summary: "A conceptual plaque shape appears along a coronary vessel. The narrowing is illustrative and is not measured from a patient." , status: "PLAQUE CONCEPT"},
  { id: "ischemia", name: "Myocardial ischemia", summary: "The downstream area is highlighted to represent reduced oxygen supply in this conceptual scene.", status: "OXYGEN SUPPLY CONCEPT" },
] as const;

type ScenarioId = (typeof scenarios)[number]["id"];

export function HeartSimulationCanvas() {
  const [activeId, setActiveId] = useState<ScenarioId>("healthy");
  const active = scenarios.find((scenario) => scenario.id === activeId) ?? scenarios[0];

  return (
    <section className="simulation-grid" aria-label="Conceptual cardiovascular scenarios">
      <div className="simulation-panel">
        <div className="simulation-stage" data-scenario={active.id}>
          <svg className="simulation-art" viewBox="0 0 520 420" role="img" aria-label={`${active.name} conceptual heart illustration`}>
            <defs><linearGradient id="sim-heart" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stopColor="#f8faff"/><stop offset="1" stopColor="#e8efff"/></linearGradient></defs>
            <g fill="none" stroke="#c1cff9" strokeWidth="1"><circle cx="260" cy="204" r="168"/><circle cx="260" cy="204" r="137" strokeDasharray="3 8"/><path d="M54 204h412M260 22v362M107 69l306 270M108 339 412 69" strokeOpacity=".55"/></g>
            <g className="heart-group">
              <path className="simulation-heart" d="M258 328c-18-18-110-84-119-151-7-54 26-89 70-78 23 6 40 24 49 43 8-21 25-37 49-43 43-11 80 25 72 78-10 68-98 133-121 151Z" fill="url(#sim-heart)"/>
              <path d="M252 147c-19-31-17-64 4-84 18-16 43-14 54 2 10 15 5 34-4 50M264 145c-12-30-6-59 15-78M309 136c9-27 31-40 53-30 19 9 24 30 15 51" fill="none" stroke="#315bf0" strokeWidth="11" strokeLinecap="round"/>
              <path d="M253 163c-8 23-6 48 7 67 11 18 12 44 1 67M308 156c-5 26-20 48-42 64M224 181c19-1 32 9 43 27 16-13 33-16 51-11" fill="none" stroke="#7b98f8" strokeWidth="2.5"/>
              <path className="vessel" d="M265 184c30-12 54-13 78-2 19 8 34 8 54 3"/>
              <path className="vessel-inner" d="M265 184c30-12 54-13 78-2 19 8 34 8 54 3"/>
              <path className="plaque" d="M332 176c9-9 18-7 24 1 5 7 4 16-3 21-8 5-18 2-22-5-4-6-4-12 1-17Z"/>
              <path className="ischemia-zone" d="M338 222c17-14 40-11 50 8 8 16 1 34-16 41-17 7-34-2-39-18-4-12-2-23 5-31Z"/>
              <circle className="oxygen-dot oxygen-one" cx="289" cy="177" r="4"/><circle className="oxygen-dot oxygen-two" cx="322" cy="178" r="4"/><circle className="oxygen-dot oxygen-three" cx="357" cy="180" r="4"/>
            </g>
            <g fill="#fff" stroke="#315bf0" strokeWidth="2"><circle cx="260" cy="37" r="5"/><circle cx="428" cy="204" r="5"/><circle cx="93" cy="204" r="5"/></g>
            <path d="M44 361h72l15-1 12-18 13 39 15-66 17 46h62" fill="none" stroke="#e653a5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <text x="300" y="363" fill="#8492ac" fontSize="9" fontFamily="monospace" letterSpacing="1.5">ILLUSTRATIVE MODEL</text>
          </svg>
          <span className="simulation-caption">{active.status}</span>
          <span className="simulation-cross cross-one">+</span><span className="simulation-cross cross-two">+</span>
        </div>
      </div>

      <aside className="scenario-panel">
        <span className="section-kicker"><i/> INTERACTIVE CONCEPT</span>
        <h2>{active.name}</h2>
        <p>{active.summary}</p>
        <div className="scenario-tabs" role="group" aria-label="Choose a scenario">
          {scenarios.map((scenario) => <button key={scenario.id} className="scenario-tab" type="button" aria-pressed={activeId === scenario.id} onClick={() => setActiveId(scenario.id)}><i/>{scenario.name}<span>→</span></button>)}
        </div>
        <div className="scenario-description" aria-live="polite"><span>SCENE NOTE</span><p>{activeId === "healthy" ? "This view is a visual reference for the two scenario states." : activeId === "cad" ? "The highlighted shape represents a plaque concept; no stenosis value is calculated." : "The colored region represents an oxygen-supply concept, not a patient measurement."}</p></div>
        <div className="simulation-notice"><strong>Conceptual illustration only.</strong> These scenes are not predictions and should not be used for diagnosis or treatment.</div>
      </aside>
    </section>
  );
}
