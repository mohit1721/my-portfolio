"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { FiArrowUpRight, FiExternalLink } from "react-icons/fi";
import { themeRegistry } from "../../lib/themes";
import { useTheme } from "./themeProvider";

export function ThemeSwitcher({ compact = false }) {
  const { theme, setTheme } = useTheme();
  return <label className={`theme-switcher ${compact ? "theme-switcher--compact" : ""}`}><span className="sr-only">Visual theme</span><select value={theme} onChange={(event) => setTheme(event.target.value)} aria-label="Visual theme">{Object.entries(themeRegistry).map(([key, item]) => <option key={key} value={key}>{item.label}</option>)}</select></label>;
}

export function SectionLabel({ index, children }) { return <div className="section-label"><span>{index}</span><span>{children}</span></div>; }

export function Reveal({ children, delay = 0, className = "" }) { return <motion.div className={className} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.12 }} transition={{ duration: 0.55, delay }}>{children}</motion.div>; }

export function ProjectCard({ project, featured = false }) {
  const track = () => { fetch("/api/track", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ type: "project_click", page: "/portfolio", project: project.id }) }).catch(() => {}); };
  return <article className={`project-card ${featured ? "project-card--featured" : ""}`}>
    <Link href={project.link} target="_blank" rel="noreferrer" onClick={track} className="project-card__image" style={{ "--project-image": `url(${project.image})` }}>
      <Image src={project.image} alt={`${project.title} project preview`} fill sizes="(max-width: 900px) 100vw, 50vw" loading="lazy" />
      <span className="project-card__overlay"><FiExternalLink /> Visit build</span>
    </Link>
    <div className="project-card__body"><div className="project-card__meta"><span>{project.number}</span><span>{project.type}</span></div><h3>{project.title}</h3><p>{project.description}</p><div className="tag-row">{project.tech.map((tag) => <span key={tag}>{tag}</span>)}</div><Link href={`/portfolio/${project.id}`} className="text-link">Read case study <FiArrowUpRight /></Link></div>
  </article>;
}

export function SocialLinks({ socials }) { return <div className="social-links">{socials.map((social) => <a key={social.label} href={social.href} target="_blank" rel="noreferrer">{social.label}<FiArrowUpRight /></a>)}</div>; }
