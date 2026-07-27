import { NextResponse } from "next/server";
import { getCachedContent } from "../../../lib/contentStore";

export const dynamic = "force-dynamic";

export async function GET() { return NextResponse.json(await getCachedContent(), { headers: { "Cache-Control": "public, s-maxage=60, stale-while-revalidate=300" } }); }
