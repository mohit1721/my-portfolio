"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { defaultTheme, themeRegistry } from "../../lib/themes";

const ThemeContext = createContext({ theme: defaultTheme, setTheme: () => {} });

export default function ThemeProvider({ children }) {
  const [theme, setThemeState] = useState(defaultTheme);
  useEffect(() => { const stored = localStorage.getItem("portfolio-theme"); if (stored) { setThemeState(stored); return; } fetch("/api/content").then((response) => response.ok ? response.json() : null).then((content) => { if (content?.theme) setThemeState(content.theme); }).catch(() => {}); }, []);
  const setTheme = (next) => { const value = themeRegistry[next] ? next : defaultTheme; setThemeState(value); localStorage.setItem("portfolio-theme", value); };
  const tokens = themeRegistry[theme].tokens;
  const style = Object.fromEntries(Object.entries(tokens).map(([key, value]) => [`--${key}`, value]));
  const value = useMemo(() => ({ theme, setTheme }), [theme]);
  return <ThemeContext.Provider value={value}><div data-theme={theme} style={style} className="theme-root">{children}</div></ThemeContext.Provider>;
}

export const useTheme = () => useContext(ThemeContext);
