"use client";

import { useLayoutEffect, useRef } from "react";

// Keep one line mounted across selections so even an interrupted slide starts
// at the current visual position. The links remain the source of aria-current.
export default function SlidingIndicator({ selection, preview = false }) {
  const line = useRef(null);

  useLayoutEffect(() => {
    const marker = line.current;
    const nav = marker.parentElement;
    const current = nav.querySelector("a[aria-current]");
    let target = current;

    function position() {
      if (!target || !nav.offsetWidth) {
        marker.hidden = true;
        return;
      }
      const bounds = nav.getBoundingClientRect();
      const item = target.getBoundingClientRect();
      const x = item.left - bounds.left;
      const y = item.bottom - bounds.top - nav.clientTop;
      marker.style.transform = `translate3d(${x}px, ${y}px, 0) scaleX(${item.width})`;
      marker.hidden = false;
    }

    function show(link) {
      if (link === target) return;
      target = link;
      position();
    }

    function hover(event) {
      const link = event.target.closest("a");
      if (link && event.pointerType === "mouse") show(link);
    }

    function restore() {
      show(current);
    }

    position();
    const observer = new ResizeObserver(position);
    observer.observe(nav);
    nav.querySelectorAll("a").forEach(link => observer.observe(link));
    if (preview) {
      nav.addEventListener("pointerover", hover);
      nav.addEventListener("pointerleave", restore);
    }
    return () => {
      observer.disconnect();
      nav.removeEventListener("pointerover", hover);
      nav.removeEventListener("pointerleave", restore);
    };
  }, [selection, preview]);

  return <span className="sliding-indicator" ref={line} aria-hidden="true" hidden />;
}
