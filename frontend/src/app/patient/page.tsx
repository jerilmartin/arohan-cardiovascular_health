import { DocumentUpload } from "@/components/patient/DocumentUpload";

export default function PatientPage() {
  return (
    <div className="page-stack">
      <div className="page-intro">
        <div><span className="section-kicker"><i/> DOCUMENT WORKSPACE</span><h1>Bring a report<br/>into focus.</h1><p>Extract text from a PDF or image, then review what was recognized. Uploaded files are not saved as patient records.</p></div>
        <div className="page-ornament" aria-hidden="true"><span>⌁</span></div>
      </div>
      <div className="patient-workspace-grid">
        <DocumentUpload />
        <aside className="info-card">
          <span className="section-kicker"><i/> HOW IT WORKS</span>
          <h2>From document to readable text.</h2>
          <ul>
            <li><span>01</span><div><strong>Add a report</strong><p>Select a scanned PDF or common image format, up to 25 MB.</p></div></li>
            <li><span>02</span><div><strong>Extract the text</strong><p>Digital PDF text is read directly; scans are processed with OCR.</p></div></li>
            <li><span>03</span><div><strong>Review the result</strong><p>Check the extracted text for accuracy before using it.</p></div></li>
          </ul>
          <div className="info-callout"><strong>Designed for careful review</strong><p>OCR can confuse letters and numbers. This prototype does not interpret values or provide diagnosis or treatment advice.</p></div>
        </aside>
      </div>
    </div>
  );
}
