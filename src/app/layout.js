import "./globals.css";
import Providers from "@/components/layout/Providers";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Manrope, Playfair_Display } from "next/font/google";
import { SITE_URL } from "@/lib/site";

const displayFont = Playfair_Display({ subsets:["latin"], weight:["500","600","700"], variable:"--font-display", display:"swap" });
const manrope = Manrope({ subsets:["latin"], variable:"--font-manrope", display:"swap" });

export const metadata = {
  metadataBase: new URL(SITE_URL),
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
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large" } },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" dir="ltr" suppressHydrationWarning className={`${displayFont.variable} ${manrope.variable}`}>
      <body id="top">
        <Providers>
          <Header />
          <main>{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
