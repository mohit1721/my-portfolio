"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { themeRegistry } from "../../lib/themes";
import { AdminSkeleton } from "../components/skeleton";
import AssetUpload from "./assetUpload";

const tabs = ["overview", "content", "theme"];
const cloneContent = (value) => JSON.parse(JSON.stringify(value));

function AnalyticsList({ title, items = [] }) {
  return <div className="analytics-list"><h3>{title}</h3>{items.length ? items.slice(0, 5).map((item) => <div key={item.label} className="analytics-list__row"><span>{item.label}</span><strong>{item.value}</strong></div>) : <p className="muted-copy">No data yet.</p>}</div>;
}

function AssetRow({ kind, title, subtitle, image, onUploaded }) {
  let previewUrl = image;
  let displayName = subtitle;
  
  if (kind === "resume" && image) {
    if (image.toLowerCase().endsWith(".pdf") && image.includes("cloudinary.com")) {
      previewUrl = image.replace(/\.pdf$/i, ".jpg");
    }
    if (subtitle && subtitle !== "Upload PDF or image") {
      displayName = `Current: ${subtitle}`;
    } else {
      const fileName = image.split('/').pop();
      displayName = `Current: ${fileName.substring(0, 30)}${fileName.length > 30 ? '...' : ''}`;
    }
  }

  return <div className="asset-row"><div className={`asset-preview asset-preview--${kind}`} style={previewUrl ? { backgroundImage: `url(${previewUrl})` } : undefined} aria-label={previewUrl ? `${title} preview` : "No file uploaded"} /><div className="asset-row__copy"><strong>{title}</strong><span>{displayName}</span><AssetUpload kind={kind} onUploaded={onUploaded} /></div></div>;
}

export default function AdminDashboard({ email }) {
  const router = useRouter();
  const [tab, setTab] = useState("overview");
  const [analytics, setAnalytics] = useState(null);
  const [content, setContent] = useState(null);
  const [draft, setDraft] = useState("");
  const [status, setStatus] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    async function loadWorkspace() {
      try {
        const contentResponse = await fetch("/api/admin/content");
        if (contentResponse.status === 401) { router.replace("/admin/login"); return; }
        const nextContent = await contentResponse.json();
        const analyticsResponse = await fetch("/api/admin/analytics");
        if (!active) return;
        setContent(nextContent);
        setDraft(JSON.stringify(nextContent, null, 2));
        setAnalytics(analyticsResponse.ok ? await analyticsResponse.json() : {});
      } catch { if (active) setError("Unable to load the admin workspace."); }
    }
    loadWorkspace();
    return () => { active = false; };
  }, [router]);

  const maxDaily = useMemo(() => Math.max(...(analytics?.daily || []).map((item) => item.value), 1), [analytics]);

  async function saveContent(next = draft) {
    try {
      const parsed = typeof next === "string" ? JSON.parse(next) : next;
      const response = await fetch("/api/admin/content", { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(parsed) });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error);
      setContent(data.content); setDraft(JSON.stringify(data.content, null, 2)); setStatus("Saved just now."); setError("");
    } catch (saveError) { setError(saveError.message || "Invalid JSON. Nothing was saved."); }
  }

  async function saveAsset(kind, index, url, originalFilename) {
    const next = cloneContent(content);
    if (kind === "project") next.projects[index].image = url;
    if (kind === "experience") next.experience[index].logo = url;
    if (kind === "resume") {
      next.profile.resume = url;
      if (originalFilename) next.profile.resumeName = originalFilename;
    }
    await saveContent(next);
    setStatus("Asset uploaded, optimized, and saved.");
  }

  async function logout() { await fetch("/api/auth/logout", { method: "POST" }); router.replace("/admin/login"); }
  if (!content) return <AdminSkeleton />;

  return <div className="admin-shell"><div className="admin-wrap">
    <header className="admin-header"><div><div className="eyebrow">Mandal studio / admin</div><h1>Control room.</h1><p className="admin-session">Signed in as {email}</p></div><div className="header-actions"><a className="button button--ghost" href="/" target="_blank">View site ↗</a><button className="button" onClick={logout}>Log out</button></div></header>
    <nav className="admin-nav" aria-label="Admin sections">{tabs.map((item) => <button className={tab === item ? "active" : ""} key={item} onClick={() => setTab(item)}>{item}</button>)}</nav>
    {error && <p className="error-message" role="alert">{error}</p>}{status && <p className="form-message" role="status">{status}</p>}

    {tab === "overview" && <>
      <div className="admin-grid">{[["Total views", analytics?.totalViews || 0], ["Unique visitors", analytics?.uniqueVisitors || 0], ["Last 7 days", analytics?.last7Days || 0], ["Contact notes", analytics?.recent?.filter((item) => item.type === "contact_submission").length || 0]].map(([label, value]) => <div className="stat-card" key={label}><span className="stat-card__label">{label}</span><strong>{value}</strong></div>)}</div>
      <div className="admin-panel"><h2>Views / last 14 days</h2><div className="chart">{(analytics?.daily || []).map((item) => <div className="chart-bar" key={item.date} title={`${item.date}: ${item.value}`} style={{ height: `${Math.max(8, (item.value / maxDaily) * 100)}%` }} />)}</div><div className="chart-labels">{(analytics?.daily || []).filter((_, index) => index % 2 === 0).map((item) => <span key={item.date}>{item.date}</span>)}</div></div>
      <div className="admin-panel analytics-breakdown"><AnalyticsList title="Pages" items={analytics?.pageViews} /><AnalyticsList title="Project clicks" items={analytics?.projectClicks} /><AnalyticsList title="Referrers" items={analytics?.referrers} /><AnalyticsList title="Devices" items={analytics?.devices} /><AnalyticsList title="Browsers" items={analytics?.browsers} /></div>
      <div className="admin-panel"><h2>Recent activity</h2><div className="admin-table"><table><thead><tr><th>Event</th><th>Page / project</th><th>Device</th><th>When</th></tr></thead><tbody>{(analytics?.recent || []).length ? analytics.recent.map((item, index) => <tr key={`${item.createdAt}-${index}`}><td>{item.type}</td><td>{item.project || item.page || "—"}</td><td>{item.device || "—"}</td><td>{item.createdAt ? new Date(item.createdAt).toLocaleString() : "—"}</td></tr>) : <tr><td colSpan="4">No activity yet. Open the public site to seed the first view.</td></tr>}</tbody></table></div></div>
    </>}

    {tab === "content" && <div className="admin-panel"><h2>Portfolio content</h2><p className="muted-copy">Upload assets here or edit the validated content document below. Project thumbnails are optimized for cards; company logos are fitted into a small transparent-safe square.</p><div className="asset-manager"><div><h3>Profile assets</h3><AssetRow kind="resume" title="Resume" subtitle={content.profile?.resumeName || "Upload PDF or image"} image={content.profile?.resume || null} onUploaded={(url, originalFilename) => saveAsset("resume", null, url, originalFilename)} /></div><div><h3>Project thumbnails</h3>{content.projects.map((project, index) => <AssetRow key={project.id} kind="project" title={project.title} subtitle="1200 × 760 card image" image={project.image} onUploaded={(url) => saveAsset("project", index, url)} />)}</div><div><h3>Experience logos</h3>{content.experience.map((item, index) => <AssetRow key={`${item.company}-${index}`} kind="experience" title={item.company} subtitle="160 × 160 transparent-safe mark" image={item.logo} onUploaded={(url) => saveAsset("experience", index, url)} />)}</div></div><textarea value={draft} onChange={(event) => setDraft(event.target.value)} style={{ width: "100%", minHeight: 580, padding: 18, background: "var(--bg)", color: "var(--text)", border: "1px solid color-mix(in srgb, var(--text) 20%, transparent)", fontFamily: "monospace", fontSize: 12 }} spellCheck="false" /><button className="button" style={{ marginTop: 18 }} onClick={() => saveContent()}>Save content</button></div>}

    {tab === "theme" && <div className="admin-panel"><h2>Visual direction</h2><p className="muted-copy">Presets are stored as tokens so layout and content stay stable while the expression changes.</p><div className="admin-grid">{Object.entries(themeRegistry).map(([key, item]) => <button key={key} className="stat-card" onClick={() => saveContent({ ...content, theme: key })} style={{ textAlign: "left", cursor: "pointer", borderColor: content.theme === key ? "var(--primary)" : undefined }}><span className="stat-card__label">{item.label}</span><strong style={{ fontSize: 24 }}>{key}</strong></button>)}</div></div>}
  </div></div>;
}
