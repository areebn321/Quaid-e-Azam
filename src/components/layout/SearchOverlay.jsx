"use client";

import { useEffect, useRef } from "react";
import { ArrowUpRight, Search, X } from "lucide-react";
import useArchiveSearch, { suggestions } from "../useArchiveSearch";

export default function SearchOverlay({ open, setOpen }) {
  const inputRef = useRef(null);
  const dialogRef = useRef(null);
  const previouslyFocused = useRef(null);
  const { query, setQuery, results, submitSearch, selectResult } = useArchiveSearch();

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
        const focusable = dialogRef.current.querySelectorAll("button, input, a[href]");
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
      previouslyFocused.current?.focus?.({ preventScroll: true });
    };
  }, [open, setOpen]);

  if (!open) return null;

  return (
    <div className="search-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) setOpen(false); }}>
      <section ref={dialogRef} className="search-dialog" role="dialog" aria-modal="true" aria-labelledby="archive-search-title">
        <div className="search-dialog-top">
          <div className="search-dialog-title"><Search size={18} aria-hidden="true" /><h2 id="archive-search-title" className="serif">Search the archive</h2></div>
          <button className="icon-button" type="button" onClick={() => setOpen(false)} aria-label="Close search"><X /></button>
        </div>
        <form onSubmit={submitSearch}>
        <label className="search-field">
          <span className="sr-only">Search events, people, places, speeches, and photographs</span>
        <input ref={inputRef} value={query} type="search" placeholder="Try a year, person, event, or place" onChange={(event) => setQuery(event.target.value)} />
        </label>
        {query.trim() ? (
          <div className="search-results" aria-live="polite" aria-relevant="additions text">
            <p className="eyebrow">{results.length} {results.length === 1 ? "record" : "records"}</p>
            {results.length ? results.map((item) => <a key={`${item.category}-${item.href}-${item.title}`} href={item.href} onClick={() => { selectResult(item); setQuery(""); setOpen(false); }}><span className="search-result-category">{item.category}</span><span><strong>{item.title}</strong><small>{item.description}</small></span><ArrowUpRight size={17} aria-hidden="true" /></a>) : <p className="search-empty">No records match that search. Try a year, a person, or one of the suggested topics.</p>}
          </div>
        ) : (
          <div className="search-suggestions"><p className="eyebrow">Suggested searches</p><div>{suggestions.map((term) => <button key={term} type="button" onClick={() => { setQuery(term); inputRef.current?.focus(); }}>{term}</button>)}</div></div>
        )}
        </form>
      </section>
    </div>
  );
}
