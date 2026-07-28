"use client";

import { useState } from "react";

export default function AssetUpload({ kind, onUploaded }) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  async function upload(event) {
    const file = event.target.files?.[0];
    if (!file) return;
    setBusy(true); setError("");
    const form = new FormData(); form.append("file", file); form.append("kind", kind);
    try {
      const response = await fetch("/api/admin/upload", { method: "POST", body: form });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Upload failed.");
      onUploaded(data.url, data.originalFilename);
    } catch (uploadError) { setError(uploadError.message); } finally { setBusy(false); event.target.value = ""; }
  }
  return <label className="asset-upload"><span>{busy ? "Optimizing…" : kind === "resume" ? "Upload file" : "Upload image"}</span><input type="file" accept={kind === "resume" ? "application/pdf,image/png,image/jpeg,image/webp,image/svg+xml" : "image/png,image/jpeg,image/webp,image/svg+xml"} onChange={upload} disabled={busy} />{error && <small>{error}</small>}</label>;
}
