const routes = [
  "", "journey", "biography", "timeline", "movement", "speeches",
  "quotations", "gallery", "people", "places", "documents", "sources", "archive",
];

export default function sitemap() {
  const base = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  return routes.map((route) => ({
    url: route ? `${base}/${route}` : base,
    changeFrequency: "monthly",
    priority: route === "" ? 1 : route === "journey" || route === "timeline" ? 0.85 : 0.7,
  }));
}
