const allowedEvents = new Set([
  "journey_start", "journey_complete", "chapter_open", "timeline_select",
  "search_submit", "search_zero_result", "gallery_open", "speech_open",
  "source_open", "quiz_complete",
]);

const allowedProperties = new Set(["chapterId", "year", "category", "recordId", "resultCount", "score", "total"]);

/**
 * Provider-neutral, local-only engagement hook. It emits a browser event for
 * an explicitly configured adapter and never sends network requests itself.
 * Raw search text and personal data are intentionally excluded.
 */
export function trackEngagement(eventName, properties = {}) {
  if (typeof window === "undefined" || !allowedEvents.has(eventName)) return;
  const safeProperties = Object.fromEntries(
    Object.entries(properties).filter(([key, value]) => allowedProperties.has(key) && ["string", "number", "boolean"].includes(typeof value)),
  );
  window.dispatchEvent(new CustomEvent("jinnah:analytics", {
    detail: { event: eventName, properties: safeProperties },
  }));
}
