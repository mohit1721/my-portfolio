"use client";

import Link from "next/link";
import { useState } from "react";
import { FiMenu, FiX } from "react-icons/fi";
import { ThemeSwitcher } from "./portfolioUI";

const links = [{ href: "/", label: "Home" }, { href: "/about", label: "About" }, { href: "/portfolio", label: "Work" }, { href: "/contact", label: "Contact" }];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  return <header className="site-header">
    <Link href="/" className="brand" onClick={() => setOpen(false)}><span className="brand-mark">MK</span><span>mohit<span className="brand-sub">.dev</span></span></Link>
    <nav className="desktop-nav" aria-label="Primary navigation">{links.map((link) => <Link key={link.href} href={link.href}>{link.label}</Link>)}</nav>
    <div className="header-actions"><ThemeSwitcher compact /><button className="menu-button" onClick={() => setOpen((value) => !value)} aria-label={open ? "Close navigation" : "Open navigation"}>{open ? <FiX /> : <FiMenu />}</button></div>
    {open && <nav className="mobile-menu" aria-label="Mobile navigation">{links.map((link) => <Link key={link.href} href={link.href} onClick={() => setOpen(false)}>{link.label}</Link>)}</nav>}
  </header>;
}
