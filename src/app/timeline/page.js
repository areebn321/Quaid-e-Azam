import Link from "next/link";
import TimelineExplorer from "@/components/TimelineExplorer";

export const metadata = {
  title: "Historical Timeline",
  description: "Explore 13 dated events in Muhammad Ali Jinnah's life and the Pakistan Movement through an accessible interactive chronology.",
  alternates: { canonical: "/timeline" },
};

export default function TimelinePage() {
  return <div className="editorial-page timeline-page"><header className="editorial-hero container-wide"><p className="eyebrow">A chronology · 1876–1948</p><h1 className="serif">A life in time.</h1><p className="reading-copy">Choose a year or move event by event. Each entry keeps the date, context, and related archive records together. The chronology works without 3D or scroll animation.</p></header><section className="container-wide timeline-main" aria-label="Interactive historical chronology"><TimelineExplorer /></section><section className="timeline-footnote container-wide"><p className="eyebrow">Read beyond the dates</p><p>Chronology gives sequence; it cannot explain every political debate or historical interpretation. Continue to the <Link href="/movement">Pakistan Movement</Link>, <Link href="/biography">biography</Link>, or <Link href="/sources">source notes</Link>.</p></section></div>;
}
