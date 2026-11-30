"use client";

import { useRef, useState, type DragEvent } from "react";

type Extraction = { filename: string; status: string; extracted_text: string };

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:8000/api";
const MAX_FILE_SIZE = 25 * 1024 * 1024;
const ACCEPTED_EXTENSIONS = [".pdf", ".png", ".jpg", ".jpeg", ".tif", ".tiff", ".bmp"];

async function explainResponseError(response: Response) {
  try {
    const body = await response.json();
    return typeof body.detail === "string" ? body.detail : `Upload failed (${response.status}).`;
  } catch {
    return `Upload failed (${response.status}).`;
  }
}

export function DocumentUpload() {
  const inputRef = useRef<HTMLInputElement>(null);
  const [file, setFile] = useState<File | null>(null);
  const [busy, setBusy] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<Extraction | null>(null);

  function selectFile(nextFile?: File) {
    setError("");
    setResult(null);
    setDragging(false);
    if (!nextFile) return;
    const extension = `.${nextFile.name.split(".").pop()?.toLowerCase() ?? ""}`;
    if (!ACCEPTED_EXTENSIONS.includes(extension)) {
      setFile(null);
      setError("Choose a PDF, PNG, JPG, TIFF, or BMP image.");
      return;
    }
    if (nextFile.size > MAX_FILE_SIZE) {
      setFile(null);
      setError("This file is larger than 25 MB. Choose a smaller file.");
      return;
    }
    setFile(nextFile);
  }

  function handleDrop(event: DragEvent<HTMLLabelElement>) {
    event.preventDefault();
    selectFile(event.dataTransfer.files?.[0]);
  }

  async function uploadDocument() {
    if (!file || busy) return;
    setBusy(true);
    setError("");
    setResult(null);
    try {
      const form = new FormData();
      form.append("file", file);
      const response = await fetch(`${API_BASE_URL}/documents/upload`, { method: "POST", body: form });
      if (!response.ok) throw new Error(await explainResponseError(response));
      setResult(await response.json() as Extraction);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Could not process this document.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className="upload-card" aria-labelledby="upload-title">
      <div className="upload-heading">
        <div><span className="section-kicker"><i/> DOCUMENT INGESTION</span><h2 id="upload-title">Extract report text</h2><p>Digital PDF text is read directly; image scans are processed with OCR.</p></div>
        <span className="local-status"><i/> LOCAL PROCESSING</span>
      </div>

      <label
        className={`dropzone${file ? " has-file" : ""}${dragging ? " dragging" : ""}`}
        htmlFor="clinical-document"
        onDragEnter={(event) => { event.preventDefault(); setDragging(true); }}
        onDragOver={(event) => event.preventDefault()}
        onDragLeave={(event) => { if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setDragging(false); }}
        onDrop={handleDrop}
      >
        <input
          ref={inputRef}
          id="clinical-document"
          type="file"
          accept=".pdf,.png,.jpg,.jpeg,.tif,.tiff,.bmp,application/pdf,image/png,image/jpeg,image/tiff,image/bmp"
          onChange={(event) => { selectFile(event.target.files?.[0]); event.currentTarget.value = ""; }}
          disabled={busy}
        />
        <span className="upload-icon" aria-hidden="true">↑</span>
        <span className="dropzone-title">{file ? file.name : "Drop a report here, or browse files"}</span>
        <span className="dropzone-hint">PDF or image · up to 25 MB</span>
        <span className="browse-button">Browse files</span>
      </label>

      <div className="upload-actions">
        <p>Files are processed for text review and are not saved as patient records.</p>
        <button className="button-primary" type="button" onClick={uploadDocument} disabled={!file || busy}>
          {busy ? <><span className="button-spinner"/> Processing…</> : <>Extract text <span>→</span></>}
        </button>
      </div>

      {error && <div className="alert-error" role="alert"><strong>Couldn’t process the file.</strong><span>{error}</span></div>}
      {result && (
        <div className="ocr-result" aria-live="polite">
          <div className="result-heading"><div><span className="result-check">✓</span><strong>Text extraction complete</strong></div><span>{result.filename}</span></div>
          <pre>{result.extracted_text || "No readable text was detected in this document."}</pre>
          <p className="result-note">Review extracted text for accuracy. OCR can misread characters and values.</p>
        </div>
      )}
    </section>
  );
}
