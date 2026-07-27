"use client";

import { useEffect } from "react";

export default function TrackView({ page }) {
  useEffect(() => { fetch("/api/track", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ type: "view", page }) }).catch(() => {}); }, [page]);
  return null;
}
