"use client";

import { useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";
import { useSyncExternalStore } from "react";

const subscribe = () => () => {};
const getClientSnapshot = () => true;
const getServerSnapshot = () => false;

export default function ThemeToggle({ className = "" }) {
  const { resolvedTheme, setTheme } = useTheme();
  const mounted = useSyncExternalStore(subscribe, getClientSnapshot, getServerSnapshot);
  if (!mounted || !resolvedTheme) return <button className={`focus-ring ${className}`} aria-label="Toggle theme" style={{width:40,height:40}} />;
  const dark = resolvedTheme === "dark";
  return (
    <button
      className={`focus-ring ${className}`}
      aria-label={`Switch to ${dark ? "light" : "dark"} theme`}
      onClick={() => setTheme(dark ? "light" : "dark")}
      style={{ width:40, height:40, border:"1px solid var(--line)", borderRadius:"50%", background:"var(--surface)", color:"var(--ink)", display:"grid", placeItems:"center" }}
    >
      {dark ? <Sun size={17} /> : <Moon size={17} />}
    </button>
  );
}
