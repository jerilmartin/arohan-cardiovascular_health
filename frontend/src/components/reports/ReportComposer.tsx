"use client";

import { useEffect, useState } from "react";

const sampleNote = "Four illustrative records were processed. One systolic blood pressure value was outside the configured range and one value was missing. Both were imputed using the sample median. The transformed preview contains no missing values.";

export function ReportComposer() {
  const [title, setTitle] = useState("Data review summary");
  const [notes, setNotes] = useState(sampleNote);
  const [dateLabel, setDateLabel] = useState("DATE NOT SET");

  useEffect(() => {
    setDateLabel(new Intl.DateTimeFormat("en", { dateStyle: "long", timeZone: "UTC" }).format(new Date()).toUpperCase());
  }, []);

  return (
    <div className="report-layout">
      <section className="composer-card" aria-labelledby="composer-title">
        <span className="section-kicker"><i/> EDITABLE DRAFT</span>
        <h2 id="composer-title">Compose a review note</h2>
        <label className="field-group"><span>Document title</span><input value={title} onChange={(event) => setTitle(event.target.value)} maxLength={90}/></label>
        <label className="field-group"><span>Review notes</span><textarea value={notes} onChange={(event) => setNotes(event.target.value)} maxLength={2500} rows={8}/></label>
        <div className="composer-actions"><button className="button-primary" type="button" onClick={() => window.print()}>Print or save as PDF <span>↗</span></button><button className="button-outline" type="button" onClick={() => { setTitle("Data review summary"); setNotes(sampleNote); }}>Reset example</button></div>
        <p className="composer-help">The preview updates as you edit. Use your browser’s print dialog to save a PDF.</p>
      </section>

      <section className="report-preview" aria-label="Live report preview">
        <div className="preview-toolbar"><span>LIVE PREVIEW</span><span>DEMO CONTENT</span></div>
        <article className="report-paper">
          <div className="report-paper-brand"><span className="brand-mark small-mark" aria-hidden="true"><i/><i/><i/></span> AROHAN<span className="report-pink-dot"/></div>
          <h2>{title || "Untitled review"}</h2>
          <span className="report-date">PREPARED {dateLabel}</span>
          <div className="report-rule"/>
          <h3>Review notes</h3>
          <p>{notes || "Add review notes in the editor to see them here."}</p>
          <div className="report-disclaimer"><strong>Illustrative content.</strong> This draft is for information organization only. It does not contain a model-generated risk score or medical recommendation.</div>
        </article>
      </section>
    </div>
  );
}
