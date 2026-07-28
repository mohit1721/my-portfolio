import { NextResponse } from "next/server";
import { createHash } from "crypto";
import { requireAdmin } from "../../../../lib/auth";

export const runtime = "nodejs";

const transformations = {
  project: "f_auto,q_auto,c_fill,w_1200,h_760",
  experience: "f_auto,q_auto,c_fit,w_160,h_160",
  resume: "",
};

function cloudinaryConfig() {
  return process.env.CLOUDINARY_CLOUD_NAME && process.env.CLOUDINARY_API_KEY && process.env.CLOUDINARY_API_SECRET;
}

export async function POST(request) {
  try {
    await requireAdmin();
    if (!cloudinaryConfig()) return NextResponse.json({ error: "Cloudinary is not configured. Add the CLOUDINARY_* variables first." }, { status: 503 });
    const data = await request.formData();
    const file = data.get("file");
    const kind = data.get("kind");
    if (!(file instanceof File) || transformations[kind] === undefined) return NextResponse.json({ error: "Choose a file and a valid asset type." }, { status: 400 });
    if (file.size > 8 * 1024 * 1024) return NextResponse.json({ error: "Files must be smaller than 8 MB." }, { status: 413 });
    if (!file.type.startsWith("image/") && kind !== "resume") return NextResponse.json({ error: "Only image files are supported for this type." }, { status: 415 });

    const timestamp = Math.floor(Date.now() / 1000);
    const folder = `portfolio/${kind}s`;
    const signatureBase = `folder=${folder}&timestamp=${timestamp}`;
    const signature = createHash("sha1").update(`${signatureBase}${process.env.CLOUDINARY_API_SECRET}`).digest("hex");
    const form = new FormData();
    form.append("file", new Blob([await file.arrayBuffer()], { type: file.type }), file.name);
    form.append("api_key", process.env.CLOUDINARY_API_KEY);
    form.append("timestamp", String(timestamp));
    form.append("folder", folder);
    form.append("signature", signature);
    const response = await fetch(`https://api.cloudinary.com/v1_1/${process.env.CLOUDINARY_CLOUD_NAME}/auto/upload`, { method: "POST", body: form });
    const result = await response.json();
    if (!response.ok) return NextResponse.json({ error: result.error?.message || "Cloudinary upload failed." }, { status: 502 });
    const optimizedUrl = transformations[kind] ? result.secure_url.replace("/upload/", `/upload/${transformations[kind]}/`) : result.secure_url;
    return NextResponse.json({ ok: true, url: optimizedUrl, publicId: result.public_id, kind, originalFilename: file.name });
  } catch (error) {
    return NextResponse.json({ error: error.message === "UNAUTHORIZED" ? "Unauthorized" : "Upload failed." }, { status: error.message === "UNAUTHORIZED" ? 401 : 500 });
  }
}
