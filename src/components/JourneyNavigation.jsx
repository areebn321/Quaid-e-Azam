"use client";

import { useEffect, useRef, useState } from "react";
import SlidingIndicator from "./SlidingIndicator";
import { trackEngagement } from "@/lib/analytics";

export default function JourneyNavigation({ chapters }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const opened = useRef(new Set());
  useEffect(() => {
    trackEngagement("journey_start");
    const nodes = chapters.map((chapter) => document.getElementById(chapter.id)).filter(Boolean);
    if (!nodes.length) return undefined;
    if (!("IntersectionObserver" in window)) return;
    function observe() {
      // One horizontal band through the reading area, independent of screen width.
      const y = Math.floor(window.innerHeight * 0.5);
      const observer = new IntersectionObserver(entries => {
        const visible = entries.find(entry => entry.isIntersecting);
        if (!visible) return;
        setActiveIndex(nodes.indexOf(visible.target));
        const chapterId = visible.target.id;
        if (opened.current.has(chapterId)) return;
        opened.current.add(chapterId);
        trackEngagement("chapter_open", { chapterId });
        if (opened.current.size === chapters.length) trackEngagement("journey_complete");
      }, { rootMargin: `-${y}px 0px -${window.innerHeight - y - 1}px 0px` });
      nodes.forEach(node => observer.observe(node));
      return observer;
    }
    let observer = observe();
    const resize = () => { observer.disconnect(); observer = observe(); };
    window.addEventListener("resize", resize);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", resize);
    };
  }, [chapters]);

  return (
    <div className="journey-progress-wrap container-wide">
      <nav className="journey-chapter-nav" aria-label="Journey chapters">
        {chapters.map((chapter, index) => (
          <a key={chapter.id} href={`#${chapter.id}`} aria-current={activeIndex === index ? "step" : undefined}>
            <span>{String(index + 1).padStart(2, "0")}</span>{chapter.navTitle}
          </a>
        ))}
        <SlidingIndicator selection={activeIndex} />
      </nav>
      <div className="journey-progress" role="progressbar" aria-label="Current journey chapter" aria-valuemin={1} aria-valuemax={chapters.length} aria-valuenow={activeIndex + 1}>
        <span style={{ transform: `scaleX(${(activeIndex + 1) / chapters.length})` }} />
      </div>
    </div>
  );
}
