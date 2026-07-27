import { getCachedContent } from "../../lib/contentStore";
import AboutClient from "./aboutClient";

export const dynamic = "force-dynamic";

export default async function AboutPage() { return <AboutClient content={await getCachedContent()} />; }
