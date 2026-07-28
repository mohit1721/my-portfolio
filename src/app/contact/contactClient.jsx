"use client";

import { useState } from "react";
import { FiArrowUpRight } from "react-icons/fi";
import { SectionLabel, SocialLinks } from "../components/portfolioUI";
import TrackView from "../components/trackView";

export default function ContactClient({ content }) {
  const [status, setStatus] = useState(""); const [loading, setLoading] = useState(false); const { profile, socials } = content;
 async function submit(event) {
  event.preventDefault();

  const form = event.currentTarget;
  const formData = new FormData(form);

  setLoading(true);
  setStatus("");

  try {
    const response = await fetch("/api/contact", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(Object.fromEntries(formData)),
    });

    const data = await response.json();

    setStatus(data.message || data.error);

    if (response.ok) {
      form.reset();
    }
  } catch (error) {
    console.error("Contact form submission failed:", error);

    setStatus(
      "Something went wrong. Please try again in a few moments."
    );
  } finally {
    setLoading(false);
  }
}
  return <><TrackView page="/contact" /><div className="page-intro page-shell"><div className="eyebrow">03 / Contact</div><h1>Let’s make<br /><span className="accent-text">something useful.</span></h1><p>No performance. No awkward formality. Just send the context and I’ll meet you there.</p></div><section className="section page-shell"><div className="contact-grid"><div><SectionLabel index="01">Find me here</SectionLabel><p className="about-copy" style={{ marginTop: 28 }}>If you’re building a product, untangling a frontend, or thinking through a technical direction, I’m always happy to compare notes.</p><div style={{ marginTop: 34 }}><a href={`mailto:${profile.email}`} className="text-link">{profile.email} <FiArrowUpRight /></a></div><div style={{ marginTop: 32 }}><SocialLinks socials={socials} /></div></div><form className="contact-card form-grid" onSubmit={submit}><div className="field"><label htmlFor="name">Your name</label><input id="name" name="name" required placeholder="Jane Doe" /></div><div className="field"><label htmlFor="email">Email address</label><input id="email" name="email" type="email" required placeholder="you@company.com" /></div><div className="field"><label htmlFor="message">The brief</label><textarea id="message" name="message" required minLength={10} placeholder="A few words about what you’re working on..." /></div><button className="button" type="submit" disabled={loading}>{loading ? "Sending…" : "Send message"} <FiArrowUpRight /></button>{status && <p className="form-message" role="status">{status}</p>}</form></div></section></>;
}
