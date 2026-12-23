"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { ChevronLeft, ChevronRight, ExternalLink } from "lucide-react";
import { photos } from "@/data/gallery";
import { timeline, eventSources } from "@/data/timeline";
import { trackEngagement } from "@/lib/analytics";
import TrackedExternalLink from "@/components/TrackedExternalLink";

const eventImages = {
  1876: "wazir", 1896: "barrister-1910", 1900: "barrister-1910",
  1929: "jinnah-1945", 1940: "lahore-1940", 1947: "liaquat", 1948: "mazar",
};

const relatedByYear = {
  1876: ["/biography#early-life", "/places#wazir-mansion"],
  1887: ["/biography#early-life"],
  1892: ["/biography#early-life"],
  1896: ["/biography#biography-the-law"],
  1900: ["/biography#biography-the-law"],
  1934: ["/biography#biography-movement"],
  1913: ["/movement#political-leadership"],
  1916: ["/movement#lucknow-pact-1916"],
  1929: ["/movement#fourteen-points"],
  1940: ["/movement#lahore-resolution"],
  1946: ["/movement#negotiations"],
  1947: ["/movement#independence-1947", "/speeches#constituent-assembly-1947"],
  1948: ["/places#mazar-e-quaid"],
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
      if (window.location.hash && !window.location.hash.startsWith("#event-")) return;
      const record = timeline.find(event => window.location.hash === `#event-${event.year}`);
      const filter = window.history.state?.period;
      setCategory(record && filter === record.category ? filter : "All periods");
      setSelectedYear(record?.year || timeline[0].year);
    };
    selectHash();
    const target = window.location.hash.slice(1);
    const frame = requestAnimationFrame(() => {
      if (target.startsWith("event-")) document.getElementById(target)?.scrollIntoView({ block: "start" });
    });
    window.addEventListener("popstate", selectHash);
    window.addEventListener("hashchange", selectHash);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("popstate", selectHash);
      window.removeEventListener("hashchange", selectHash);
    };
  }, []);

  useEffect(() => {
    const button = document.querySelector('.timeline-year-rail [aria-pressed="true"]');
    if (!button) return;
    const rail = button.parentElement;
    const item = button.getBoundingClientRect();
    const bounds = rail.getBoundingClientRect();
    if (item.left < bounds.left || item.right > bounds.right) rail.scrollLeft += item.left - bounds.left;
    if (item.top < bounds.top || item.bottom > bounds.bottom) rail.scrollTop += item.top - bounds.top;
  }, [current.year, category]);

  const selectEvent = (event, shouldFocus = false, period = category) => {
    if (selectedYear === event.year && category === period && window.location.hash) return;
    setCategory(period);
    setSelectedYear(event.year);
    trackEngagement("timeline_select", { year: event.year });
    window.history.pushState({ period }, "", `/timeline#event-${event.year}`);
    if (shouldFocus) requestAnimationFrame(() => document.getElementById(`event-${event.year}`)?.focus());
  };

  const move = (delta) => {
    const next = Math.min(events.length - 1, Math.max(0, index + delta));
    selectEvent(events[next], true);
  };

  if (!current) return null;
  const image = photos[eventImages[current.year]];
  const related = relatedByYear[current.year] || ["/archive#timeline"];
  const institutionalReference = eventSources[current.year];

  return (
    <div className="timeline-explorer">
      <div className="timeline-controls">
        <label>Filter chronology <select value={category} onChange={(event) => {
          const period = event.target.value;
          const first = timeline.find(item => period === "All periods" || item.category === period);
          selectEvent(first, false, period);
        }}><option>All periods</option>{categories.slice(1).map((item) => <option key={item}>{item}</option>)}</select></label>
        <p aria-live="polite">Selected year <strong>{current.year}</strong> · {index + 1} of {events.length}</p>
      </div>
      <div className="timeline-explorer-grid">
        <nav className="timeline-year-rail" aria-label="Select a historical event">
          {events.map((event) => <button key={event.year} type="button" aria-pressed={current.year === event.year} onClick={() => selectEvent(event)}>{event.year}<span>{event.title}</span></button>)}
        </nav>
        <article className="timeline-event" id={`event-${current.year}`} tabIndex={-1} aria-labelledby="timeline-event-title">
          <div className="timeline-event-copy"><p className="eyebrow">{current.category} · {current.date}</p><h2 id="timeline-event-title" className="serif">{current.title}</h2><p className="reading-copy">{current.description}</p><div className="event-significance"><strong>Context</strong><p>{current.detail}</p></div>
            {related.length > 0 && <div className="related-records"><strong>Related records</strong>{related.map((href) => <Link key={href} href={href}>{href.includes("/biography") ? "Biography" : href.includes("/places") ? "Historical place" : href.includes("/speeches") ? "Speech record" : href.includes("/movement") ? "Pakistan Movement" : "Archive record"}</Link>)}</div>}
            <div className="timeline-event-source"><span className="eyebrow">Source</span><TrackedExternalLink href={institutionalReference.url} recordId={current.year}>{institutionalReference.name} <ExternalLink size={14} /></TrackedExternalLink></div>
          </div>
          {image && <figure className="timeline-event-figure">
            <Link href={`/gallery#photo-${image.id}`} style={{ aspectRatio: image.imageAspectRatio }}>
              <Image src={image.image} alt={image.alt} fill sizes="(max-width: 760px) 100vw, 38vw" style={{ objectFit: "contain", objectPosition: image.imagePosition }} />
            </Link>
            <figcaption>{image.title} · {image.date}{image.licenseUrl && " · A.Savin"}</figcaption>
          </figure>}
        </article>
      </div>
      <div className="timeline-event-navigation"><button type="button" className="button button-secondary" onClick={() => move(-1)} disabled={index === 0} aria-label="Previous event"><ChevronLeft size={18} /> Previous event</button><div className="timeline-progress-track" role="progressbar" aria-label="Timeline position" aria-valuemin={1} aria-valuemax={events.length} aria-valuenow={index + 1}><span style={{ transform: `scaleX(${(index + 1) / events.length})` }} /></div><button type="button" className="button button-secondary" onClick={() => move(1)} disabled={index === events.length - 1} aria-label="Next event">Next event <ChevronRight size={18} /></button></div>
    </div>
  );
}
