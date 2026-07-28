import { NextResponse } from "next/server";
import { z } from "zod";
import { requireAdmin } from "../../../../lib/auth";
import { getCachedContent, saveCachedContent } from "../../../../lib/contentStore";

const contentSchema = z.object({
  profile: z
    .object({
      name: z.string().min(1),
      role: z.string().min(1),
      eyebrow: z.string(),
      intro: z.string(),
      about: z.string(),
      location: z.string(),
      email: z.string().email(),
      resume: z.string().url(),
    })
    .passthrough(),

  skills: z.array(z.string()),

  experience: z.array(
    z
      .object({
        period: z.string(),
        title: z.string(),
        company: z.string(),
        text: z.string(),
        logo: z.string().url().or(z.literal("")).optional(),
      })
      .passthrough()
  ),

  projects: z.array(
    z
      .object({
        id: z.string(),
        number: z.string(),
        title: z.string(),
        type: z.string(),
        description: z.string(),
        tech: z.array(z.string()),
        image: z.string().url(),
        link: z.string().url(),
      })
      .passthrough()
  ),

  socials: z.array(
    z
      .object({
        label: z.string(),
        href: z.string().url(),
      })
      .passthrough()
  ),

  theme: z.string(),
}).passthrough();
export async function GET() {
  try { await requireAdmin(); return NextResponse.json(await getCachedContent()); } catch { return NextResponse.json({ error: "Unauthorized" }, { status: 401 }); }
}

export async function PUT(request) {
  try {
    await requireAdmin();
    const parsed = contentSchema.safeParse(await request.json());
    if (!parsed.success) return NextResponse.json({ error: "Content validation failed", details: parsed.error.flatten() }, { status: 400 });
    const next = await saveCachedContent(parsed.data);
    return NextResponse.json({ ok: true, content: next });
  } catch (error) { return NextResponse.json({ error: error.message === "UNAUTHORIZED" ? "Unauthorized" : "Unable to save content" }, { status: error.message === "UNAUTHORIZED" ? 401 : 500 }); }
}
