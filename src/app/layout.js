import "./globals.css";
import Providers from "@/components/layout/Providers";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ScrollProgress from "@/components/animations/ScrollProgress";
import SmoothScroll from "@/components/animations/SmoothScroll";
import { Manrope, Noto_Nastaliq_Urdu, Playfair_Display } from "next/font/google";
import Script from "next/script";

const displayFont = Playfair_Display({ subsets:["latin"], weight:["500","600","700"], variable:"--font-display", display:"swap" });
const manrope = Manrope({ subsets:["latin"], variable:"--font-manrope", display:"swap" });
const nastaliq = Noto_Nastaliq_Urdu({ subsets:["arabic"], variable:"--font-nastaliq", display:"swap" });

export const metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  title: {
    default: "Jinnah Legacy | Muhammad Ali Jinnah",
    template: "%s | Jinnah Legacy",
  },
  description:
    "Explore the life, leadership, speeches, documents, and enduring legacy of Quaid-e-Azam Muhammad Ali Jinnah.",
  icons: {
    icon: [{ url: "/favicon-jinnah.png?v=2", type: "image/png", sizes: "192x192" }],
    shortcut: [{ url: "/favicon-jinnah.png?v=2", type: "image/png" }],
    apple: [{ url: "/favicon-jinnah.png?v=2", type: "image/png" }],
  },
  openGraph: {
    title: "Jinnah Legacy",
    description: "One Nation. One Vision. An Enduring Legacy.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${displayFont.variable} ${manrope.variable} ${nastaliq.variable}`}>
      <head>
        <Script
          id="jinnah-intro-state"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{
            __html: `try{document.documentElement.dataset.jinnahIntro=sessionStorage.getItem("jinnah-intro-shown")==="1"?"seen":"new"}catch{document.documentElement.dataset.jinnahIntro="new"}`,
          }}
        />
      </head>
      <body>
        <Providers>
          <ScrollProgress />
          <SmoothScroll />
          <Header />
          <main>{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
