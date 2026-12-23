"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Search, X } from "lucide-react";
import { searchArchive } from "@/data/search";
import { trackEngagement } from "@/lib/analytics";

const suggestions = ["1929", "Lahore Resolution", "Fatima Jinnah", "Wazir Mansion"];

export default function SearchOverlay({ open, setOpen }) {
  const inputRef = useRef(null);
  const closeRef = useRef(null);
  const previouslyFocused = useRef(null);
  const resultsRef = useRef([]);
  const [query, setQuery] = useState("");
  const searchResults = useMemo(() => searchArchive(query), [query]);
  const trackSearch = () => {
    if (!query.trim()) return;
    trackEngagement("search_submit", { resultCount: searchResults.length });
    if (!searchResults.length) trackEngagement("search_zero_result");
  };

  useEffect(() => {
    if (!open) return undefined;
    previouslyFocused.current = document.activeElement;
    const oldOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    requestAnimationFrame(() => inputRef.current?.focus());
    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        setOpen(false);
        return;
      }
      if (event.key === "Tab") {
        const focusable = [inputRef.current, ...resultsRef.current.filter(Boolean), closeRef.current].filter(Boolean);
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = oldOverflow;
      window.removeEventListener("keydown", onKeyDown);
      previouslyFocused.current?.focus?.();
    };
  }, [open, setOpen]);

  if (!open) return null;

  return (
    <div className="search-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) setOpen(false); }}>
      <section className="search-dialog" role="dialog" aria-modal="true" aria-labelledby="archive-search-title">
        <div className="search-dialog-top">
          <div className="search-dialog-title"><Search size={18} aria-hidden="true" /><h2 id="archive-search-title" className="serif">Search the archive</h2></div>
          <button ref={closeRef} className="icon-button" type="button" onClick={() => setOpen(false)} aria-label="Close search"><X /></button>
        </div>
        <form onSubmit={(event) => { event.preventDefault(); trackSearch(); }}>
        <label className="search-field">
          <span className="sr-only">Search events, people, places, speeches, and photographs</span>
        <input ref={inputRef} type="search" placeholder="Try a year, person, event, or place" onChange={(event) => setQuery(event.target.value)} />
        </label>
        {query.trim() ? (
          <div className="search-results" aria-live="polite" aria-relevant="additions text">
            <p className="eyebrow">{searchResults.length} {searchResults.length === 1 ? "record" : "records"}</p>
            {searchResults.length ? searchResults.map((item, index) => <Link ref={(node) => { resultsRef.current[index] = node; }} key={`${item.category}-${item.href}-${item.title}`} href={item.href} onClick={() => { trackSearch(); if (item.category === "Speeches") trackEngagement("speech_open", { recordId: item.href.split("#").at(-1) || "speeches" }); setOpen(false); }}><span className="search-result-category">{item.category}</span><span><strong>{item.title}</strong><small>{item.description}</small></span><ArrowUpRight size={17} aria-hidden="true" /></Link>) : <p className="search-empty">No records match that search. Try a year, a person, or one of the suggested topics.</p>}
          </div>
        ) : (
          <div className="search-suggestions"><p className="eyebrow">Suggested searches</p><div>{suggestions.map((term) => <button key={term} type="button" onClick={() => { setQuery(term); if (inputRef.current) inputRef.current.value = term; }}>{term}</button>)}</div></div>
        )}
        </form>
      </section>
    </div>
  );
}
