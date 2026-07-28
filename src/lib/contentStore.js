/* global globalThis */
import { revalidateTag, unstable_cache } from "next/cache";
import { connectToDatabase } from "./db";
import Portfolio from "../models/Portfolio";

const CONTENT_TAG = "portfolio-content";

const getDbContent = async () => {
  try {
    if (await connectToDatabase()) {
      const stored = await Portfolio.findOne({ key: "main" }).lean();
      if (stored?.content) return stored.content;
    }
  } catch (error) {
    console.error("Content read failed:", error.message);
  }
  return {
    theme: "cyberpunk",
    profile: { name: "", role: "", eyebrow: "", intro: "", about: "", location: "", email: "", resume: "" },
    skills: [],
    experience: [],
    projects: [],
    socials: []
  };
};

const cachedRead = unstable_cache(getDbContent, [CONTENT_TAG], { revalidate: 60, tags: [CONTENT_TAG] });

export async function getCachedContent() {
  return cachedRead();
}

export async function saveCachedContent(next) {
  globalThis.__portfolioContentCache = next;
  if (await connectToDatabase()) {
    await Portfolio.findOneAndUpdate({ key: "main" }, { key: "main", content: next }, { upsert: true, returnDocument: 'after' });
  }
  revalidateTag(CONTENT_TAG);
  return next;
}
