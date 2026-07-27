/* global globalThis, Set */
import { connectToDatabase } from "./db";
import AnalyticsEvent from "../models/AnalyticsEvent";

const memoryEvents = globalThis.__portfolioEvents || [];
globalThis.__portfolioEvents = memoryEvents;

function parseAgent(agent = "") {
  const device = /mobile|android|iphone/i.test(agent) ? "Mobile" : /tablet|ipad/i.test(agent) ? "Tablet" : "Desktop";
  const browser = /edg/i.test(agent) ? "Edge" : /chrome/i.test(agent) ? "Chrome" : /firefox/i.test(agent) ? "Firefox" : /safari/i.test(agent) ? "Safari" : "Other";
  return { device, browser };
}

export async function recordEvent(event) {
  const saved = { ...event, ...parseAgent(event.userAgent), createdAt: new Date() };
  delete saved.userAgent;
  memoryEvents.push(saved);
  void persistEvent(saved);
  return saved;
}

async function persistEvent(saved) {
  try {
    if (await connectToDatabase()) await AnalyticsEvent.create(saved);
  } catch (error) { console.error("Analytics persistence failed:", error.message); }
}

export async function getAnalytics() {
  let events = [...memoryEvents];
  try {
    if (await connectToDatabase()) events = await AnalyticsEvent.find().sort({ createdAt: -1 }).limit(5000).lean();
  } catch (error) { console.error("Analytics read failed:", error.message); }
  const now = Date.now();
  const since = (days) => new Date(now - days * 86400000);
  const views = events.filter((event) => event.type === "view");
  const unique = new Set(views.map((event) => event.visitorId).filter(Boolean));
  const countSince = (days) => views.filter((event) => new Date(event.createdAt) >= since(days)).length;
  const by = (field) => Object.entries(events.reduce((acc, event) => { const key = event[field] || "Unknown"; acc[key] = (acc[key] || 0) + 1; return acc; }, {})).map(([label, value]) => ({ label, value })).sort((a,b) => b.value - a.value);
  const daily = Array.from({ length: 14 }, (_, index) => {
    const date = new Date(now - (13 - index) * 86400000); const key = date.toISOString().slice(0, 10);
    return { date: key.slice(5), value: views.filter((event) => new Date(event.createdAt).toISOString().slice(0, 10) === key).length };
  });
  return { totalViews: views.length, uniqueVisitors: unique.size, today: countSince(1), last7Days: countSince(7), last30Days: countSince(30), pageViews: by("page"), projectClicks: by("project").filter((item) => item.label !== "Unknown"), referrers: by("referrer").filter((item) => item.label !== "Unknown"), devices: by("device"), browsers: by("browser"), locations: by("country").filter((item) => item.label !== "Unknown"), daily, recent: events.slice(-12).reverse() };
}
