"use client";

import { AnimatePresence, motion } from "framer-motion";
import { usePathname } from "next/navigation";
import Navbar from "./navbar";
import ThemeProvider from "./themeProvider";
import LivingEffects from "./livingEffects";

export default function TransitionProvider({ children, resumeUrl }) {
  const pathname = usePathname();
  const isAdmin = pathname.startsWith("/admin");
  if (isAdmin) return <ThemeProvider>{children}</ThemeProvider>;
  return <ThemeProvider><LivingEffects /><Navbar resumeUrl={resumeUrl} /><AnimatePresence mode="wait"><motion.main key={pathname} className="page-main" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: .35 }}>{children}</motion.main></AnimatePresence></ThemeProvider>;
}
