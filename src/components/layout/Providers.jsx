"use client";

import { ThemeProvider } from "next-themes";
import { LanguageProvider } from "@/components/layout/LanguageProvider";
import IntroLoader from "@/components/layout/IntroLoader";
import CustomCursor from "@/components/ui/CustomCursor";

export default function Providers({ children }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
      <LanguageProvider>
        <IntroLoader />
        <CustomCursor />
        <div id="site-shell">{children}</div>
      </LanguageProvider>
    </ThemeProvider>
  );
}
