"use client";

import { ThemeProvider } from "next-themes";
import { LanguageProvider } from "@/components/layout/LanguageProvider";
import IntroLoader from "@/components/layout/IntroLoader";

export default function Providers({ children }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
      <LanguageProvider>
        <IntroLoader />
        <div id="site-shell">{children}</div>
      </LanguageProvider>
    </ThemeProvider>
  );
}
