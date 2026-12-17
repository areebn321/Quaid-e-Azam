"use client";

import { useEffect, useMemo, useState } from "react";
import { Search, X, ArrowUpRight } from "lucide-react";
import { searchIndex } from "@/data/search";

export default function SearchOverlay({ open, setOpen }) {
  const [query, setQuery] = useState("");

  useEffect(() => {
    const onKey = (event) => {
      if ((event.ctrlKey || event.metaKey) && typeof event.key === "string" && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen(true);
      }
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [setOpen]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return searchIndex.slice(0, 6);
    return searchIndex.filter((item) => `${item.title} ${item.description} ${item.category}`.toLowerCase().includes(q)).slice(0, 10);
  }, [query]);

  if (!open) return null;
  return (
    <div role="dialog" aria-modal="true" aria-label="Search Jinnah Legacy" style={{position:"fixed",zIndex:100,inset:0,background:"rgba(7,12,9,.72)",backdropFilter:"blur(10px)",padding:"12vh 20px 30px"}}>
      <div style={{width:"min(760px,100%)",margin:"0 auto",background:"var(--surface-strong)",border:"1px solid var(--line)",boxShadow:"0 30px 100px rgba(0,0,0,.35)"}}>
        <div style={{display:"flex",alignItems:"center",borderBottom:"1px solid var(--line)",padding:"14px 18px"}}>
          <Search size={20} style={{color:"var(--gold)",flexShrink:0}} />
          <input autoFocus value={query} onChange={(e)=>setQuery(e.target.value)} aria-label="Search all content" placeholder="Search the archive..." style={{width:"100%",border:0,outline:0,background:"transparent",color:"var(--ink)",fontSize:"clamp(18px,3vw,24px)",padding:"12px"}} />
          <button className="focus-ring" onClick={()=>setOpen(false)} aria-label="Close search" style={{border:0,background:"transparent",color:"var(--ink)"}}><X /></button>
        </div>
        <div style={{maxHeight:"55vh",overflowY:"auto",padding:"8px"}}>
          {results.length ? results.map((item)=>(
            <a key={item.href} href={item.href} onClick={()=>setOpen(false)} style={{display:"grid",gridTemplateColumns:"110px 1fr auto",gap:"14px",alignItems:"center",padding:"16px",borderBottom:"1px solid var(--line)"}}>
              <span className="eyebrow">{item.category}</span>
              <span><strong style={{display:"block",marginBottom:4}}>{item.title}</strong><small style={{color:"var(--muted)"}}>{item.description}</small></span>
              <ArrowUpRight size={17} style={{color:"var(--gold)"}} />
            </a>
          )) : <div style={{padding:"36px",textAlign:"center",color:"var(--muted)"}}>No results found. Try a name, date, or theme.</div>}
        </div>
      </div>
    </div>
  );
}
