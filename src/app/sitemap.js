import { SITE_URL } from "@/lib/site";

const routes = [
  "", "journey", "biography", "timeline", "movement", "speeches",
  "quotations", "gallery", "people", "places", "documents", "sources", "archive",
];

export default function sitemap() {
  return routes.map((route) => ({
    url: new URL(`/${route}`, SITE_URL).href,
    changeFrequency: "monthly",
    priority: route === "" ? 1 : route === "journey" || route === "timeline" ? 0.85 : 0.7,
  }));
}
