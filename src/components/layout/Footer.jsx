"use client";

import { usePathname } from "next/navigation";
import { archiveLinks } from "@/data/collections";
import Link from "next/link";
import { ArrowUp, ArrowUpRight } from "lucide-react";

const footerGroups = [
  { title: "Explore", links: [["Guided journey", "/journey"], ["Biography", "/biography"], ["Timeline", "/timeline"], ["Pakistan Movement", "/movement"]] },
  { title: "Archive", links: archiveLinks },
  { title: "Research", links: [["Sources and notes", "/sources"], ["Archive directory", "/archive"]] },
];

export default function Footer() {
  const pathname = usePathname();
  return <footer id="footer" className="site-footer"><div className="container-wide"><div className="footer-main"><div className="footer-brand"><Link href="/" className="footer-brand-lockup" aria-current={pathname === "/" ? "page" : undefined}><span className="footer-monogram" aria-hidden="true">J</span><span className="footer-brand-name">Jinnah Legacy</span></Link><p>A digital historical museum exploring the life, leadership, and public record of Quaid-e-Azam Muhammad Ali Jinnah.</p><span className="footer-motto">One nation. One vision.</span></div>{footerGroups.map((group) => <nav className="footer-link-group" aria-label={group.title} key={group.title}><h2>{group.title}</h2>{group.links.map(([label, href]) => <Link href={href} key={href} aria-current={pathname === href ? "page" : undefined}>{label}</Link>)}</nav>)}</div><div className="footer-bottom"><span>See individual records for sources and image credits.</span><Link className="footer-top-button" href="#top">Back to top <ArrowUp size={15} aria-hidden="true" /></Link></div><p className="footer-external-note"><ArrowUpRight size={13} /> External source links open in a new tab where marked.</p></div></footer>;
}
