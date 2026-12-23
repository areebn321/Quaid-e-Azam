"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { ChevronLeft, ChevronRight, ExternalLink } from "lucide-react";
import { timeline } from "@/data/timeline";
import { trackEngagement } from "@/lib/analytics";
import TrackedExternalLink from "@/components/TrackedExternalLink";

const eventImages = {
  1876: { src: "/images/wazir-mansion.webp", alt: "Wazir Mansion in Karachi, associated with Jinnah's birth and childhood" },
  1896: { src: "/images/jinnah-1945.png", alt: "Archival portrait of Muhammad Ali Jinnah" },
  1929: { src: "/images/jinnah-1945-with-bg.jpg", alt: "Archival portrait of Muhammad Ali Jinnah" },
  1940: { src: "/images/lahore-working-committee-1940.jpg", alt: "All-India Muslim League Working Committee at its Lahore session in March 1940" },
  1947: { src: "/images/jinnah-1945.png", alt: "Archival portrait of Muhammad Ali Jinnah" },
  1948: { src: "/images/mazar-e-quaid.webp", alt: "Mazar-e-Quaid in Karachi" },
};

const relatedByYear = {
  1876: ["/biography#early-life", "/places#wazir-mansion"],
  1913: ["/movement#political-leadership"],
  1916: ["/movement#political-leadership"],
  1929: ["/movement#fourteen-points"],
  1940: ["/movement#lahore-resolution"],
  1946: ["/movement#negotiations"],
  1947: ["/speeches#constituent-assembly-1947"],
  1948: ["/places#mazar-e-quaid"],
};

const knownPrimarySources = {
  1947: { name: "National Assembly of Pakistan · 11 August 1947 address", url: "https://na.gov.pk/en/content.php?id=74" },
};

export default function TimelineExplorer() {
  const categories = useMemo(() => ["All periods", ...new Set(timeline.map((event) => event.category))], []);
  const [category, setCategory] = useState("All periods");
  const events = useMemo(() => category === "All periods" ? timeline : timeline.filter((event) => event.category === category), [category]);
  const [selectedYear, setSelectedYear] = useState("1876");
  const index = Math.max(0, events.findIndex((event) => event.year === selectedYear));
  const current = events[index] || events[0];

  useEffect(() => {
    const selectHash = () => {
      const match = window.location.hash.match(/^#event-(\d{4})$/);
      if (match && timeline.some((event) => event.year === match[1])) {
        setSelectedYear(match[1]);
        requestAnimationFrame(() => document.getElementById(`event-${match[1]}`)?.scrollIntoView({ block: "start" }));
      }
    };
    selectHash();
    window.addEventListener("popstate", selectHash);
    window.addEventListener("hashchange", selectHash);
    return () => {
      window.removeEventListener("popstate", selectHash);
      window.removeEventListener("hashchange", selectHash);
    };
  }, []);

  const selectEvent = (event, shouldFocus = false) => {
    setSelectedYear(event.year);
    trackEngagement("timeline_select", { year: event.year });
    window.history.pushState({ year: event.year }, "", `/timeline#event-${event.year}`);
    if (shouldFocus) requestAnimationFrame(() => document.getElementById(`event-${event.year}`)?.focus());
  };

  const move = (delta) => {
    const next = Math.min(events.length - 1, Math.max(0, index + delta));
    selectEvent(events[next], true);
  };

  if (!current) return null;
  const image = eventImages[current.year];
  const related = relatedByYear[current.year] || ["/archive#timeline"];
  const primarySource = knownPrimarySources[current.year];

  return (
    <div className="timeline-explorer">
      <div className="timeline-controls">
        <label>Filter chronology <select value={category} onChange={(event) => { setCategory(event.target.value); const first = event.target.value === "All periods" ? timeline[0] : timeline.find((item) => item.category === event.target.value); if (first) setSelectedYear(first.year); }}><option>All periods</option>{categories.slice(1).map((item) => <option key={item}>{item}</option>)}</select></label>
        <p aria-live="polite">Selected year <strong>{current.year}</strong> · {index + 1} of {events.length}</p>
      </div>
      <div className="timeline-explorer-grid">
        <nav className="timeline-year-rail" aria-label="Select a historical event">
          {events.map((event) => <button key={event.year} type="button" aria-pressed={current.year === event.year} onClick={() => selectEvent(event)}>{event.year}<span>{event.title}</span></button>)}
        </nav>
        <article className="timeline-event" id={`event-${current.year}`} tabIndex={-1} aria-labelledby="timeline-event-title">
          <div className="timeline-event-copy"><p className="eyebrow">{current.category} · {current.date}</p><h2 id="timeline-event-title" className="serif">{current.title}</h2><p className="reading-copy">{current.description}</p><div className="event-significance"><strong>Context</strong><p>{current.detail}</p></div>
            {related.length > 0 && <div className="related-records"><strong>Related records</strong>{related.map((href) => <Link key={href} href={href}>{href.includes("/biography") ? "Biography" : href.includes("/places") ? "Historical place" : href.includes("/speeches") ? "Speech record" : href.includes("/movement") ? "Pakistan Movement" : "Archive record"}</Link>)}</div>}
            <div className="timeline-event-source"><span className="eyebrow">Sources and attribution</span>{primarySource ? <TrackedExternalLink href={primarySource.url} recordId={current.year}>{primarySource.name} <ExternalLink size={14} /></TrackedExternalLink> : <p>The archive’s current event dataset does not attach an item-level citation to this entry. See the <Link href="/sources">source notes</Link> and the preserved <Link href={`/archive#timeline`}>archive chronology</Link>.</p>}</div>
          </div>
          {image && <figure className="timeline-event-figure"><Image src={image.src} alt={image.alt} fill sizes="(max-width: 760px) 100vw, 38vw" /><figcaption>{image.alt}{current.year === "1940" && <span> · Historical photograph record in the gallery</span>}</figcaption></figure>}
        </article>
      </div>
      <div className="timeline-event-navigation"><button type="button" className="button button-secondary" onClick={() => move(-1)} disabled={index === 0} aria-label="Previous event"><ChevronLeft size={18} /> Previous event</button><div className="timeline-progress-track" role="progressbar" aria-label="Timeline position" aria-valuemin={1} aria-valuemax={events.length} aria-valuenow={index + 1}><span style={{ transform: `scaleX(${(index + 1) / events.length})` }} /></div><button type="button" className="button button-secondary" onClick={() => move(1)} disabled={index === events.length - 1} aria-label="Next event">Next event <ChevronRight size={18} /></button></div>
    </div>
  );
}
