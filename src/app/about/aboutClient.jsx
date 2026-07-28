"use client";

import { useRef, useState, useEffect } from "react";
import dynamic from "next/dynamic";
import { useScroll } from "framer-motion";
import { Reveal, SectionLabel } from "../components/portfolioUI";
import TrackView from "../components/trackView";

const Brain = dynamic(() => import("../components/brain"), { ssr: false, loading: () => <div style={{ minHeight: "100%", display: "grid", placeItems: "center", color: "var(--primary)", fontSize: 12 }}>Loading visual system…</div> });

export default function AboutClient({ content }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref });
  const { profile, skills, experience } = content;
  const [isMobile, setIsMobile] = useState(true);

  useEffect(() => {
    const media = window.matchMedia("(max-width: 719px)");
    setIsMobile(media.matches);
    const listener = (e) => setIsMobile(e.matches);
    media.addEventListener("change", listener);
    return () => media.removeEventListener("change", listener);
  }, []);

  return <div ref={ref}><TrackView page="/about" /><div className="page-intro page-shell"><div className="eyebrow">01 / About the builder</div><h1>Part engineer.<br /><span className="accent-text">Part translator.</span></h1><p>{profile.about}</p></div><section className="section page-shell"><div className="about-grid"><Reveal><div className="about-copy"><SectionLabel index="01">The short version</SectionLabel><p style={{ marginTop: 28 }}>I enjoy the part of software where a rough idea becomes a real thing someone can use. That means asking better questions, choosing the boring reliable option when it matters, and keeping enough curiosity for the moments that deserve a little magic.</p><p>My strongest work lives at the intersection of frontend craft, backend thinking, and a close read of how people actually move through a product.</p><div className="signature">mohit ✳</div></div></Reveal>{!isMobile && <Reveal delay={.12}><div className="brain-frame"><Brain scrollYProgress={scrollYProgress} /></div></Reveal>}</div></section><section className="section section--tint"><div className="page-shell"><div className="experience-grid"><div><SectionLabel index="02">The toolkit</SectionLabel><h2 className="statement" style={{ marginTop: 34 }}>Enough range<br /><em>to connect dots.</em></h2></div><div className="skill-cloud">{skills.map((skill) => <span key={skill}>{skill}</span>)}</div></div></div></section><section className="section page-shell"><SectionLabel index="03">Selected chapters</SectionLabel><div className="experience-list" style={{ marginTop: 34 }}>{experience.map((item) => <div className="experience-item" key={item.title}><span className="experience-item__period">{item.period}</span><div className="experience-item__brand">{item.logo && <span className="experience-item__logo" style={{ backgroundImage: `url(${item.logo})` }} aria-label={`${item.company} logo`} />}<h3>{item.title}</h3></div><p>{item.text}</p></div>)}</div></section></div>;
}

