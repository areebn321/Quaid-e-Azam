"use client";

import Link from "next/link";
import { ArrowRight, Search } from "lucide-react";
import useArchiveSearch, { suggestions } from "./useArchiveSearch";
import { directoryLinks } from "@/data/collections";

export default function ArchiveDirectory() {
  const { query, setQuery, results, submitSearch, selectResult } = useArchiveSearch();

  return (
    <section className="archive-directory container-wide" aria-labelledby="archive-directory-title">
      <div className="archive-directory-heading">
        <p className="eyebrow">Browse by collection</p>
        <h1 id="archive-directory-title" className="serif">Find a record in the archive.</h1>
        <p>Search by name, year or subject, or choose a collection.</p>
      </div>
      <form className="archive-directory-search" role="search" onSubmit={submitSearch}>
        <label htmlFor="archive-directory-searchbox">Search the historical archive</label>
        <div className="archive-directory-search-row">
          <Search size={19} aria-hidden="true" />
          <input id="archive-directory-searchbox" type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Try a year, person, event, or place" />
          <button className="button button-primary" type="submit">Search</button>
        </div>
        {!query.trim() && <div className="archive-directory-suggestions" aria-label="Suggested searches">{suggestions.map((term) => <button key={term} type="button" onClick={() => setQuery(term)}>{term}</button>)}</div>}
        {query.trim() && <div className="archive-directory-results" aria-live="polite">
          <p className="eyebrow">{results.length} {results.length === 1 ? "match" : "matches"}</p>
          {results.length ? results.map((item) => <Link key={`${item.category}-${item.href}-${item.title}`} href={item.href} onClick={() => selectResult(item)}><span>{item.category}</span><strong>{item.title}</strong><small>{item.description}</small><ArrowRight size={16} aria-hidden="true" /></Link>) : <p className="archive-directory-empty">No records match that search. Try a year, person, or collection name.</p>}
        </div>}
      </form>
      <nav className="archive-directory-links" aria-label="Archive collections">
        {directoryLinks.map(([label, href], index) => <Link href={href} key={href}><span>{String(index + 1).padStart(2, "0")}</span><strong>{label}</strong><ArrowRight size={16} aria-hidden="true" /></Link>)}
      </nav>
      <div className="related-navigation"><Link href="/movement">Pakistan Movement <ArrowRight size={15} /></Link><a href="#hero">Read the full illustrated archive <ArrowRight size={15} /></a></div>
    </section>
  );
}
