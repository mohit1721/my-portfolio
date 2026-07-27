import { getCachedContent } from "../../lib/contentStore";
import { ProjectCard, Reveal, SectionLabel } from "../components/portfolioUI";
import TrackView from "../components/trackView";

export const dynamic = "force-dynamic";

export default async function PortfolioPage() {
  const { projects } = await getCachedContent();
  return <><TrackView page="/portfolio" /><div className="page-intro page-shell"><div className="eyebrow">02 / Selected work</div><h1>Built with<br /><span className="accent-text">intent.</span></h1><p>A small archive of products, experiments, and systems. Each one started with a problem worth making clearer.</p></div><section className="section page-shell"><SectionLabel index="01">Case studies & builds</SectionLabel><div className="project-grid" style={{ marginTop: 38 }}>{projects.map((project, index) => <Reveal key={project.id} delay={index * .08}><ProjectCard project={project} featured={index === 0} /></Reveal>)}</div></section></>;
}
