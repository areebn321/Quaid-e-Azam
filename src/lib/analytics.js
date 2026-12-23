const allowedEvents = new Set([
  "journey_start", "journey_complete", "chapter_open", "timeline_select",
  "search_submit", "search_zero_result", "gallery_open", "speech_open",
  "source_open", "quiz_complete", "archive_open", "search_success", "return_visit",
]);

const allowedProperties = new Set(["chapterId", "year", "category", "recordId", "resultCount", "score", "total"]);

/**
 * Provider-neutral, local-only engagement hook. It emits a browser event for
 * an explicitly configured adapter and never sends network requests itself.
 * Raw search text and personal data are intentionally excluded.
 */
export function trackEngagement(eventName, properties = {}) {
  if (typeof window === "undefined" || privacyRequested() || !allowedEvents.has(eventName)) return;
  const safeProperties = Object.fromEntries(
    Object.entries(properties).filter(([key, value]) => allowedProperties.has(key) && ["string", "number", "boolean"].includes(typeof value)),
  );
  window.dispatchEvent(new CustomEvent("jinnah:analytics", {
    detail: { event: eventName, properties: safeProperties },
  }));
}

function privacyRequested() {
  return navigator.globalPrivacyControl || navigator.doNotTrack === "1";
}

// A day marker stays on this browser. Never emit the date or create a user ID.
export function measureVisit() {
  if (privacyRequested()) return;
  try {
    const key = "jinnah:last-visit-day";
    const today = new Date().toISOString().slice(0, 10);
    const previous = localStorage.getItem(key);
    if (previous === today) return;
    localStorage.setItem(key, today);
    if (previous && previous < today) trackEngagement("return_visit");
  } catch {
    // The archive remains usable when browser storage is disabled.
  }
}
