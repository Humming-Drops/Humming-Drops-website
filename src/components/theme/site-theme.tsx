"use client";

import { createContext, useContext } from "react";
import { DEFAULT_THEME, type Theme } from "@/lib/theme";

const SiteThemeContext = createContext<Theme>(DEFAULT_THEME);

export function SiteThemeProvider({ theme, children }: { theme: Theme; children: React.ReactNode }) {
  return <SiteThemeContext.Provider value={theme}>{children}</SiteThemeContext.Provider>;
}

/** The logo, menu and footer text chosen in the admin. */
export const useSiteTheme = () => useContext(SiteThemeContext);
