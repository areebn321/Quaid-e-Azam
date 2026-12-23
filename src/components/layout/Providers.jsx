"use client";

import { ThemeProvider } from "next-themes";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { measureVisit, trackEngagement } from "@/lib/analytics";

const collections = new Set(["archive", "biography", "timeline", "movement", "speeches", "quotations", "gallery", "people", "places", "documents", "sources"]);

export default function Providers({ children }) {
  const pathname = usePathname();
  useEffect(() => { measureVisit(); }, []);
  useEffect(() => {
    const category = pathname.slice(1);
    if (collections.has(category)) trackEngagement("archive_open", { category });
  }, [pathname]);

  return (
    <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
      {children}
    </ThemeProvider>
  );
}
