import { documentRecords, sourceRecords } from "./research";
import { biography } from "./biography";
import { gallery } from "./gallery";
import { journeyChapters, quotationRecords, speechRecords } from "./journey";
import { timeline } from "./timeline";

const people = [
  { title: "Fatima Jinnah", description: "Jinnah's sister and an important public figure in Pakistan's early history.", href: "/people#fatima-jinnah", keywords: "Madar-e-Millat family sister" },
  { title: "Liaquat Ali Khan", description: "Jinnah's principal lieutenant and Pakistan's first prime minister.", href: "/people#liaquat-ali-khan", keywords: "prime minister associate" },
  { title: "Jinnahbhai Poonja", description: "Jinnah's father.", href: "/biography#early-life", keywords: "family father" },
  { title: "Mithibai", description: "Jinnah's mother.", href: "/biography#early-life", keywords: "family mother" },
];

const places = [
  { title: "Wazir Mansion", description: "The place associated with Jinnah's birth and childhood in Karachi.", href: "/places#wazir-mansion", keywords: "Karachi birthplace house" },
  { title: "Mazar-e-Quaid", description: "The mausoleum of Muhammad Ali Jinnah in Karachi.", href: "/places#mazar-e-quaid", keywords: "Karachi memorial mausoleum" },
  { title: "Karachi", description: "Jinnah's birthplace and the setting of several events in his life.", href: "/places#karachi", keywords: "birth city Sindh" },
];

const documents = [
  { title: "Historical Documents", description: "Official correspondence and publicly accessible archives.", href: "/documents", keywords: "archive records correspondence" },
  { title: "Fourteen Points", description: "Constitutional demands presented by Jinnah in 1929.", href: "/timeline#event-1929", keywords: "1929 constitutional safeguards provincial autonomy" },
];

const thematic = [
  { title: "Education", description: "Speeches and quotation records concerning education.", href: "/speeches#education-message", keywords: "scientific technical children" },
  { title: "Pakistan Movement", description: "Muslim League, Lahore Resolution, negotiations, and partition.", href: "/movement", keywords: "1940 Lahore Resolution 1946" },
  { title: "Sources and research", description: "Institutional references and source notes used by the archive.", href: "/sources", keywords: "citation provenance primary source" },
];

export const searchIndex = [
  ...biography.map(item => ({ title: item.title, description: item.paragraphs[0], category: "Biography", href: `/biography#${item.id}`, keywords: [item.period, ...item.paragraphs.slice(1)].join(" ") })),
  ...documentRecords.map(([title, date, institution], index) => ({ title, description: `${date} · ${institution}`, category: "Document", href: `/documents#document-${index + 1}` })),
  ...sourceRecords.map(([title, , description], index) => ({ title, description, category: "Source", href: `/sources#source-${index + 1}` })),
  ...timeline.map((item) => ({ title: `${item.title} (${item.year})`, description: `${item.date}. ${item.description}`, category: "Timeline", href: `/timeline#event-${item.year}`, keywords: `${item.year} ${item.category} ${item.title} ${item.detail}` })),
  ...journeyChapters.map((item) => ({ title: item.title, description: `${item.period}. ${item.summary}`, category: "Journey", href: `/journey#${item.id}`, keywords: `${item.period} ${item.navTitle} ${item.meaning}` })),
  ...gallery.map((item) => ({ title: item.title, description: `${item.description} ${item.date}. ${item.license}`, category: "Photograph", href: `/gallery#photo-${item.id}`, keywords: `${item.category} ${item.photographer}` })),
  ...people.map((item) => ({ ...item, category: "Person" })),
  ...places.map((item) => ({ ...item, category: "Place" })),
  ...speechRecords.map((item) => ({ title: item.title, description: `${item.date}. ${item.summary}`, category: "Speech", href: `/speeches#${item.id}`, keywords: `${item.topic} ${item.kind} ${item.sourceName}` })),
  ...quotationRecords.map((item) => ({ title: item.title, description: `${item.date}. ${item.text}`, category: "Quotation", href: `/quotations#${item.id}`, keywords: `${item.topic} ${item.occasion} ${item.keywords} ${item.sourceName}` })),
  ...documents.map((item) => ({ ...item, category: "Document" })),
  ...thematic.map((item) => ({ ...item, category: "Theme" })),
];

export function searchArchive(rawQuery) {
  const aliases = { "14 points": "fourteen points", "photos": "photograph", "pictures": "photograph", "quotes": "quotation", "speeches": "speech", "pakistan resolution": "lahore resolution", "documents": "document" };
  const normalized = rawQuery.trim().toLowerCase();
  const query = Object.hasOwn(aliases, normalized) ? aliases[normalized] : normalized;
  if (!query) return [];
  const terms = query.split(/\s+/).filter(Boolean);
  return searchIndex
    .map((item) => {
      const title = item.title.toLocaleLowerCase();
      const haystack = `${title} ${item.description} ${item.category} ${item.keywords || ""}`.toLocaleLowerCase();
      const allTermsMatch = terms.every((term) => haystack.includes(term));
      if (!allTermsMatch) return null;
      const score = (title.includes(query) ? 12 : 0) + (title.includes(terms[0]) ? 5 : 0) + terms.reduce((sum, term) => sum + (haystack.includes(term) ? 1 : 0), 0);
      return { ...item, score };
    })
    .filter(Boolean)
    .sort((a, b) => b.score - a.score || a.title.localeCompare(b.title))
    .slice(0, 12);
}
