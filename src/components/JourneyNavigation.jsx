"use client";

import { useEffect, useRef, useState } from "react";
import { trackEngagement } from "@/lib/analytics";

export default function JourneyNavigation({ chapters }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const completionSent = useRef(false);
  useEffect(() => {
    trackEngagement("journey_start");
    const nodes = chapters.map((chapter) => document.getElementById(chapter.id)).filter(Boolean);
    if (!nodes.length) return undefined;
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (!visible) return;
      const index = nodes.findIndex((node) => node.id === visible.target.id);
      if (index >= 0) {
        setActiveIndex((previous) => {
          if (previous !== index) trackEngagement("chapter_open", { chapterId: chapters[index].id });
          return index;
        });
        if (index === chapters.length - 1 && !completionSent.current) {
          completionSent.current = true;
          trackEngagement("journey_complete", { chapterId: chapters[index].id });
        }
      }
    }, { rootMargin: "-22% 0px -58% 0px", threshold: [0, 0.12, 0.35] });
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, [chapters]);

  return <div className="journey-progress-wrap container-wide"><nav className="journey-chapter-nav" aria-label="Journey chapters">{chapters.map((chapter, index) => <a key={chapter.id} href={`#${chapter.id}`} aria-current={activeIndex === index ? "step" : undefined}><span>{String(index + 1).padStart(2, "0")}</span>{chapter.title}</a>)}</nav><div className="journey-progress" role="progressbar" aria-label="Current journey chapter" aria-valuemin={1} aria-valuemax={chapters.length} aria-valuenow={activeIndex + 1}><span style={{ transform: `scaleX(${(activeIndex + 1) / chapters.length})` }} /></div></div>;
}
