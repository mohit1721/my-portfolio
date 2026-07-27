import { NextResponse } from "next/server";
import { z } from "zod";
import { setSession } from "../../../../lib/auth";

const loginSchema = z.object({ email: z.string().email(), password: z.string().min(6) });

export async function POST(request) {
  const parsed = loginSchema.safeParse(await request.json());
  if (!parsed.success) return NextResponse.json({ error: "Enter a valid email and password." }, { status: 400 });
  const email = process.env.ADMIN_EMAIL || "admin@example.com";
  const password = process.env.ADMIN_PASSWORD || "portfolio-admin";
  if (parsed.data.email !== email || parsed.data.password !== password) return NextResponse.json({ error: "Invalid admin credentials." }, { status: 401 });
  await setSession(email);
  return NextResponse.json({ ok: true });
}
