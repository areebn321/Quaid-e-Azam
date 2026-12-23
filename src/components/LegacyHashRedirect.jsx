"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

const legacySections = new Set(["hero", "biography", "timeline", "movement", "speeches", "quotes", "vision", "gallery", "places", "archives", "family", "legacy", "closing", "sources"]);

export default function LegacyHashRedirect() {
  const router = useRouter();
  useEffect(() => {
    const hash = window.location.hash.slice(1);
    if (legacySections.has(hash)) router.replace(`/archive#${encodeURIComponent(hash)}`);
  }, [router]);
  return null;
}
