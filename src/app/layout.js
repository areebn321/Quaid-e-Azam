import "./globals.css";
import Providers from "@/components/layout/Providers";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Manrope, Playfair_Display } from "next/font/google";

const displayFont = Playfair_Display({ subsets:["latin"], weight:["500","600","700"], variable:"--font-display", display:"swap" });
const manrope = Manrope({ subsets:["latin"], variable:"--font-manrope", display:"swap" });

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
  alternates: { canonical: "/" },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${displayFont.variable} ${manrope.variable}`}>
      <body>
        <Providers>
          <Header />
          <main>{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
