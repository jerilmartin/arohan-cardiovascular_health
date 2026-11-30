import { ReportComposer } from "@/components/reports/ReportComposer";

export default function ReportsPage() {
  return (
    <div className="page-stack">
      <div className="page-intro">
        <div><span className="section-kicker"><i/> REPORT STUDIO</span><h1>Make the findings<br/>easy to review.</h1><p>Compose a clear review note and print it as a PDF. This tool does not generate risk predictions or clinical advice.</p></div>
        <div className="page-ornament" aria-hidden="true"><span>▤</span></div>
      </div>
      <ReportComposer />
    </div>
  );
}
