"use client";

import { useEffect } from "react";
import { trackEngagement } from "@/lib/analytics";

export default function SpeechEngagement() {
  useEffect(() => {
    const records = document.querySelectorAll(".speech-records article[id]");
    if (!records.length || !("IntersectionObserver" in window)) return undefined;
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        trackEngagement("speech_open", { recordId: entry.target.id });
        observer.unobserve(entry.target);
      }
    }, { threshold: 0.25 });
    records.forEach((record) => observer.observe(record));
    return () => observer.disconnect();
  }, []);

  return null;
}
