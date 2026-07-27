import { NextResponse } from "next/server";
import { cookies, headers } from "next/headers";
import { randomUUID } from "crypto";
import { recordEvent } from "../../../lib/analytics";

export async function POST(request) {
  const body = await request.json().catch(() => ({}));
  const cookieStore = cookies();
  const headerStore = headers();
  const visitorId = cookieStore.get("portfolio_visitor")?.value || randomUUID();
  await recordEvent({ type: body.type === "project_click" ? "project_click" : "view", page: String(body.page || "/").slice(0, 120), project: body.project ? String(body.project).slice(0, 120) : undefined, visitorId, referrer: headerStore.get("referer") || "direct", country: headerStore.get("x-vercel-ip-country") || headerStore.get("cf-ipcountry") || "Unknown", userAgent: headerStore.get("user-agent") || "" });
  const response = NextResponse.json({ ok: true });
  if (!cookieStore.get("portfolio_visitor")) response.cookies.set("portfolio_visitor", visitorId, { httpOnly: true, sameSite: "lax", secure: process.env.NODE_ENV === "production", path: "/", maxAge: 60 * 60 * 24 * 365 });
  return response;
}
