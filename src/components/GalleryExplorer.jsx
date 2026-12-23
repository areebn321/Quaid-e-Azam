"use client";

import Image from "next/image";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, ExternalLink, X } from "lucide-react";
import { gallery } from "@/data/gallery";
import { trackEngagement } from "@/lib/analytics";
import TrackedExternalLink from "@/components/TrackedExternalLink";

export default function GalleryExplorer() {
  const categories = ["All records", ...new Set(gallery.map((item) => item.category))];
  const [category, setCategory] = useState("All records");
  const items = useMemo(() => category === "All records" ? gallery : gallery.filter((item) => item.category === category), [category]);
  const [active, setActive] = useState(null);
  const closeRef = useRef(null);
  const previousFocus = useRef(null);
  const activeIndex = active === null ? -1 : items.findIndex((item) => item.id === active);
  const current = activeIndex < 0 ? null : items[activeIndex];
  const openPhoto = useCallback((itemId) => {
    if (itemId === active) return;
    setActive(itemId);
    window.history.pushState({ collection: category }, "", `/gallery#photo-${itemId}`);
  }, [active, category]);
  const closePhoto = useCallback(() => {
    setActive(null);
    if (window.location.hash.startsWith("#photo-")) window.history.replaceState({}, "", "/gallery");
  }, []);

  useEffect(() => {
    if (!current) return undefined;
    trackEngagement("gallery_open", { recordId: current.id });
    previousFocus.current = document.activeElement === document.body
      ? document.getElementById(`photo-${current.id}`)?.querySelector("button")
      : document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.closest("[data-gallery-dialog]")?.scrollTo(0, 0);
    closeRef.current?.focus({ preventScroll: true });
    const onKeyDown = (event) => {
      if (event.key === "Escape") closePhoto();
      if (event.key === "ArrowRight") openPhoto(items[(activeIndex + 1) % items.length].id);
      if (event.key === "ArrowLeft") openPhoto(items[(activeIndex - 1 + items.length) % items.length].id);
      if (event.key === "Tab") {
        const focusable = [...document.querySelectorAll("[data-gallery-dialog] button:not([hidden]), [data-gallery-dialog] a")];
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      previousFocus.current?.focus?.({ preventScroll: true });
    };
  }, [activeIndex, closePhoto, current, items, openPhoto]);

  useEffect(() => {
    const syncFromHash = () => {
      const match = window.location.hash.match(/^#photo-(.+)$/);
      const record = match && gallery.find((item) => item.id === match[1]);
      setActive(record?.id || null);
      if (record) {
        const filter = window.history.state?.collection;
        setCategory(filter === record.category ? filter : "All records");
      }
    };
    syncFromHash();
    window.addEventListener("popstate", syncFromHash);
    window.addEventListener("hashchange", syncFromHash);
    return () => {
      window.removeEventListener("popstate", syncFromHash);
      window.removeEventListener("hashchange", syncFromHash);
    };
  }, []);

  return <>
    <div className="gallery-filters" aria-label="Filter photographs">{categories.map((item) => <button type="button" key={item} aria-pressed={category === item} onClick={() => setCategory(item)}>{item}</button>)}</div>
    <div className="gallery-record-grid">{items.map((item) => <article className="gallery-record" id={`photo-${item.id}`} key={item.id}><button type="button" className="gallery-record-image" style={{ aspectRatio: item.imageAspectRatio }} onClick={() => openPhoto(item.id)} aria-label={`View record: ${item.title}`}><Image src={item.image} alt={item.alt} fill sizes="(max-width: 760px) 100vw, (max-width: 1000px) 50vw, 580px" style={{ objectFit: item.imageFit, objectPosition: item.imagePosition }} /><span>View record</span></button><div className="gallery-record-copy"><p className="eyebrow">{item.category} · {item.date}</p><h2 className="serif">{item.title}</h2><p>{item.description}</p><p className="gallery-caption">{item.imageCaption}</p><dl><div><dt>Photographer</dt><dd>{item.photographer}</dd></div><div><dt>Rights</dt><dd>{item.licenseUrl ? <a href={item.licenseUrl} target="_blank" rel="noreferrer">{item.license}</a> : item.license}</dd></div></dl><TrackedExternalLink href={item.source} recordId={item.id}>{item.sourceLabel} <ExternalLink size={14} /></TrackedExternalLink></div></article>)}</div>
    {current && <div className="gallery-modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) closePhoto(); }}><section className="gallery-modal" data-gallery-dialog role="dialog" aria-modal="true" aria-labelledby="gallery-modal-title"><button ref={closeRef} className="gallery-modal-close" type="button" onClick={closePhoto} aria-label="Close photograph"><X /></button><button hidden={items.length === 1} className="gallery-modal-prev" type="button" aria-label="Previous photograph" onClick={() => openPhoto(items[(activeIndex - 1 + items.length) % items.length].id)}><ChevronLeft /></button><figure><div className="gallery-modal-image"><Image src={current.image} alt={current.alt} fill sizes="90vw" style={{ objectFit: "contain" }} /></div><figcaption><p className="eyebrow">{current.date} · {current.category}</p><h2 id="gallery-modal-title" className="serif">{current.title}</h2><p>{current.description}</p><p>{current.imageCaption}</p><p className="gallery-modal-attribution">{current.photographer} · {current.licenseUrl ? <a href={current.licenseUrl} target="_blank" rel="noreferrer">{current.license}</a> : current.license}</p><TrackedExternalLink href={current.source} recordId={current.id}>Open source record <ExternalLink size={14} /></TrackedExternalLink></figcaption></figure><button hidden={items.length === 1} className="gallery-modal-next" type="button" aria-label="Next photograph" onClick={() => openPhoto(items[(activeIndex + 1) % items.length].id)}><ChevronRight /></button></section></div>}
  </>;
}
