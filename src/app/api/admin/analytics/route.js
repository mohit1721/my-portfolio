import { NextResponse } from "next/server";
import { requireAdmin } from "../../../../lib/auth";
import { getAnalytics } from "../../../../lib/analytics";

export async function GET() { try { await requireAdmin(); return NextResponse.json(await getAnalytics()); } catch { return NextResponse.json({ error: "Unauthorized" }, { status: 401 }); } }
