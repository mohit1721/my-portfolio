import { getCachedContent } from "../../lib/contentStore";
import ContactClient from "./contactClient";

export const dynamic = "force-dynamic";

export default async function ContactPage() { return <ContactClient content={await getCachedContent()} />; }
