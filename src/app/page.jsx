/* eslint-disable react/no-unescaped-entities */
import Link from "next/link";
import Image from "next/image";
import { FiArrowDownRight, FiArrowUpRight } from "react-icons/fi";
import { getCachedContent } from "../lib/contentStore";
import { ProjectCard, Reveal,SectionLabel, SocialLinks } from "./components/portfolioUI";
import TrackView from "./components/trackView";
import HeroIdentity from "./components/HeroIdentity/HeroIdentity";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const { profile, projects, skills, experience, socials } = await getCachedContent();
  return <>
    <TrackView page="/" />
    <section className="hero page-shell" id="home">
      <div className="hero-grid">
        <Reveal><div className="eyebrow">{profile.eyebrow}</div><h1>Building the <em>useful</em> future.</h1><p className="hero-copy">{profile.intro} {profile.about.split(".")[0]}.</p><div className="hero-actions"><Link href="/portfolio" className="button">Explore my work <FiArrowUpRight /></Link>{profile?.resume ? <a href={profile.resume} target="_blank" rel="noopener noreferrer" className="button button--ghost">Inspect Biodata <FiArrowDownRight /></a> : <Link href="/contact" className="button button--ghost">Start a conversation <FiArrowDownRight /></Link>}</div></Reveal>
        {/* <Reveal delay={.15}><div className="hero-art" aria-label="Abstract graphic representing a connected product system"><div className="hero-art__grid"><div className="hero-art__top"><span>System / 001</span><span>28° 36' N</span></div><div className="hero-art__orb" /><div className="hero-art__bottom"><span>MK</span><small>Interface, infrastructure, and the space between.</small></div></div></div></Reveal> */}
        <HeroIdentity profile={profile}/>
      </div>
    </section>
    <div className="marquee" aria-hidden="true"><div className="marquee__inner">{Array.from({ length: 2 }).flatMap((_, index) => ["Full-stack engineering", "Product thinking", "Motion + systems", "Open to good problems"].map((item) => <span key={`${index}-${item}`}>{item} ✳</span>))}</div></div>
    <section className="section page-shell" id="about"><SectionLabel index="01">A little context</SectionLabel><div className="section-heading"><h2>Calm systems.<br /><span className="accent-text">Clear outcomes.</span></h2><p>Good software should feel inevitable: easy to understand, sturdy underneath, and just expressive enough to be remembered.</p></div><p className="statement">I work across <em>product, code, and interaction</em> to turn complex requirements into focused digital experiences.</p></section>
    <section className="section section--tint" id="work"><div className="page-shell"><SectionLabel index="02">Selected work</SectionLabel><div className="section-heading"><h2>Things I’ve<br /><span className="accent-text">shipped.</span></h2><p>Three projects that reflect how I like to work: find the signal, build the system, sweat the details.</p></div><div className="project-grid">{projects.map((project, index) => <Reveal key={project.id} delay={index * .07}><ProjectCard project={project} featured={index === 0} /></Reveal>)}</div><div style={{ marginTop: 30 }}><Link href="/portfolio" className="text-link">See all projects <FiArrowUpRight /></Link></div></div></section>
    <section className="section page-shell" id="capabilities"><SectionLabel index="03">Capabilities</SectionLabel><div className="about-grid"><div><h2 className="statement">A broad toolkit, <em>one point of view.</em></h2><p className="about-copy" style={{ marginTop: 28 }}>{profile.about}</p></div><div className="skill-cloud">{skills.map((skill) => <span key={skill}>{skill}</span>)}</div></div></section>
    <section className="section section--tint" id="experience"><div className="page-shell"><SectionLabel index="04">Experience</SectionLabel><div className="experience-grid" style={{ marginTop: 45 }}><h2 className="statement">How I’ve<br /><em>grown.</em></h2><div className="experience-list">{experience.map((item) => <div className="experience-item" key={item.title}><span className="experience-item__period">{item.period}</span><div className="experience-item__brand">{item.logo && <span className="experience-item__logo" style={{ backgroundImage: `url(${item.logo})` }} aria-label={`${item.company} logo`} />}<h3>{item.title}</h3></div><p>{item.text}</p></div>)}</div></div></div></section>
    <section className="section page-shell" id="contact"><div className="contact-card"><div className="contact-grid"><div><div className="kicker">05 / Contact</div><h2 style={{ marginTop: 22 }}>Have a good<br /><span className="accent-text">problem?</span></h2><p>Tell me what you’re making, what’s stuck, or what you’re curious about. I’ll get back to you soon.</p><Link href="/contact" className="button">Say hello <FiArrowUpRight /></Link></div><SocialLinks socials={socials} /></div></div></section>
    <footer className="footer page-shell"><span>© {new Date().getFullYear()} Mohit Kumar Mandal</span><span>{profile.location}</span><Link href="/admin/login">Private admin ↗</Link></footer>
  </>;
}
