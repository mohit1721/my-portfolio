import { NextResponse } from "next/server";
import { z } from "zod";
import { headers } from "next/headers";
import { recordEvent } from "../../../lib/analytics";

const contactSchema = z.object({ name: z.string().min(2), email: z.string().email(), message: z.string().min(10).max(4000) });

export async function POST(request) {
  const parsed = contactSchema.safeParse(await request.json());
  if (!parsed.success) return NextResponse.json({ error: "Please complete every field with valid details." }, { status: 400 });
  await recordEvent({ type: "contact_submission", page: "/contact", referrer: headers().get("referer") || "direct", userAgent: headers().get("user-agent") || "" });
  return NextResponse.json({ ok: true, message: "Thanks — your note is on its way." });
}
