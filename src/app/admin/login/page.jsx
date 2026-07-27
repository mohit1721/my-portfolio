"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function AdminLoginPage() {
  const router = useRouter(); const [error, setError] = useState(""); const [loading, setLoading] = useState(false);
  async function submit(event) { event.preventDefault(); setLoading(true); setError(""); const form = new FormData(event.currentTarget); const response = await fetch("/api/auth/login", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(Object.fromEntries(form)) }); const data = await response.json(); if (!response.ok) setError(data.error); else router.push("/admin"); setLoading(false); }
  return <div className="admin-shell"><div className="login-card"><Link href="/" className="brand"><span className="brand-mark">MK</span><span>mohit<span className="brand-sub">.dev</span></span></Link><h1 style={{ marginTop: 44 }}>Private<br /><span className="accent-text">workspace.</span></h1><p>Manage the portfolio, inspect aggregate viewer signals, and shape the next iteration.</p><form className="form-grid" onSubmit={submit}><div className="field"><label htmlFor="email">Admin email</label><input id="email" name="email" type="email" defaultValue="admin@example.com" required /></div><div className="field"><label htmlFor="password">Password</label><input id="password" name="password" type="password" placeholder="Your admin password" required /></div><button className="button" type="submit" disabled={loading}>{loading ? "Checking…" : "Enter dashboard"}</button>{error && <p className="error-message" role="alert">{error}</p>}</form><p style={{ fontSize: 11, marginTop: 24 }}>Credentials come from <code>ADMIN_EMAIL</code> and <code>ADMIN_PASSWORD</code> in your environment.</p></div></div>;
}
