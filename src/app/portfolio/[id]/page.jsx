import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { FiArrowLeft, FiExternalLink } from "react-icons/fi";
import { getCachedContent } from "../../../lib/contentStore";
import TrackView from "../../components/trackView";

export const dynamic = "force-dynamic";

export default async function ProjectDetailPage({ params }) {
  const { projects } = await getCachedContent();
  const project = projects.find((item) => item.id === params.id);
  if (!project) notFound();
  return <><TrackView page={`/portfolio/${project.id}`} /><div className="page-intro page-shell"><Link href="/portfolio" className="text-link"><FiArrowLeft /> Back to work</Link><div className="eyebrow" style={{ marginTop: 54 }}>{project.number} / {project.type}</div><h1>{project.title}<br /><span className="accent-text">in focus.</span></h1><p>{project.description}</p></div><section className="section page-shell"><div className="project-card project-card--featured"><div className="project-card__image"><Image src={project.image} alt={`${project.title} preview`} fill sizes="(max-width: 900px) 100vw, 60vw" /></div><div className="project-card__body"><div className="project-card__meta"><span>Overview</span><span>Product build</span></div><h3>Designed to make the next action obvious.</h3><p>{project.description} The result is a focused experience built around trust, speed, and a clear sense of progress.</p><div className="tag-row">{project.tech.map((tag) => <span key={tag}>{tag}</span>)}</div><a href={project.link} target="_blank" rel="noreferrer" className="button">Open live build <FiExternalLink /></a></div></div></section></>;
}
