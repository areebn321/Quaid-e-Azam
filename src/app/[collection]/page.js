import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ExternalLink } from "lucide-react";
import GalleryExplorer from "@/components/GalleryExplorer";
import ShareTextButtons from "@/components/ShareTextButtons";
import SpeechEngagement from "@/components/SpeechEngagement";
import TrackedExternalLink from "@/components/TrackedExternalLink";
import { journeyChapters, quotationRecords, speechRecords } from "@/data/journey";
import { timeline } from "@/data/timeline";
import { gallery } from "@/data/gallery";

const collections = {
  biography: { title: "Biography", eyebrow: "A life in public", description: "A concise biographical route through Jinnah's early life, education, legal career, political work, and final years.", canonical: "/biography" },
  movement: { title: "Pakistan Movement", eyebrow: "Political context", description: "Follow the political milestones and negotiations recorded in the archive, with dates and links to related records.", canonical: "/movement" },
  speeches: { title: "Speeches and Addresses", eyebrow: "Historical addresses", description: "Speech records distinguish direct excerpts from editorial summaries and link to the cited source where available.", canonical: "/speeches" },
  quotations: { title: "Quotations", eyebrow: "Attributed quotations", description: "Quotation records retain their existing attribution and citation. Their text and source should be checked against the original record before reuse.", canonical: "/quotations" },
  gallery: { title: "Photographs", eyebrow: "Contextual collection", description: "Historical photographs with captions, dates, contextual notes, attribution, and rights information.", canonical: "/gallery" },
  people: { title: "People", eyebrow: "Family and associates", description: "People connected to Jinnah's life and political work, linked to the records where they appear.", canonical: "/people" },
  places: { title: "Historical Places", eyebrow: "Places in the record", description: "Locations connected to Jinnah's life and Pakistan's national memory, with related chronology and image records.", canonical: "/places" },
  documents: { title: "Historical Documents", eyebrow: "Institutional collections", description: "Publicly accessible institutional sources and archive collections for further research.", canonical: "/documents" },
  sources: { title: "Sources and Research Notes", eyebrow: "How to read this archive", description: "Institutional references and a clear distinction between source material, quotation, translation, and editorial interpretation.", canonical: "/sources" },
};

const documentRecords = [
  ["Address to the Constituent Assembly", "11 August 1947", "National Assembly of Pakistan", "https://na.gov.pk/en/content.php?id=74"],
  ["Quaid-i-Azam Papers", "Collection", "National Archives of Pakistan", "https://www.archives.gov.pk/MajorCollections.php"],
  ["National Archives Gallery", "Historical photographs", "National Archives of Pakistan", "https://www.archives.gov.pk/Gallery.php"],
  ["Quaid-i-Azam archival biography", "Institutional archive", "Quaid-i-Azam Academy", "https://fromjinnahtoquaid.gov.pk/"],
  ["Muhammad Ali Jinnah profile", "Official record", "Press Information Department", "https://pid.gov.pk/site/profile/1"],
  ["Archive Collection", "Research materials", "National Institute of Historical and Cultural Research", "https://www.nihcr.edu.pk/ArchiveCollection.html"],
];

const sourceRecords = [
  ["Quaid-i-Azam Academy", "https://fromjinnahtoquaid.gov.pk/", "Institutional biography and historical material"],
  ["Government of Pakistan · Press Information Department", "https://pid.gov.pk/site/profile/1", "Official profile record"],
  ["National Assembly of Pakistan", "https://na.gov.pk/en/content.php?id=74", "11 August 1947 address"],
  ["National Archives of Pakistan", "https://www.archives.gov.pk/", "Collections and gallery"],
  ["National Institute of Historical and Cultural Research", "https://www.nihcr.edu.pk/", "Archive and research materials"],
  ["Quaid-i-Azam Foundation", "https://www.quaidiazamfoundation.org/", "Institutional resource"],
  ["Quaid-i-Azam University · Jinnah 150", "https://jinnah150.qau.edu.pk/quotes.php", "Quotation collection listed in the original archive"],
];

export function generateStaticParams() {
  return Object.keys(collections).map((collection) => ({ collection }));
}

export async function generateMetadata({ params }) {
  const { collection } = await params;
  const info = collections[collection];
  if (!info) return {};
  return { title: info.title, description: info.description, alternates: { canonical: info.canonical } };
}

function Breadcrumb({ title }) {
  return <nav className="breadcrumbs container-wide" aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">/</span><span aria-current="page">{title}</span></nav>;
}

function BiographyContent() {
  return <div className="bio-chapters">{journeyChapters.slice(0, 5).map((chapter, index) => <article id={index === 0 ? "early-life" : `biography-${chapter.id}`} key={chapter.id}><p className="eyebrow">{chapter.period}</p><h2 className="serif">{chapter.title}</h2><p className="reading-copy">{chapter.summary}</p><p className="editorial-note"><strong>Editorial context:</strong> {chapter.meaning}</p><Link href={chapter.related}>Related chronology or archive record <ArrowRight size={15} /></Link></article>)}<article id="final-years"><p className="eyebrow">1948 · final years</p><h2 className="serif">Final years and historical memory</h2><p className="reading-copy">The archive records Jinnah&apos;s death in Karachi on 11 September 1948. His public speeches and constitutional leadership remain central to Pakistan&apos;s historical and political memory.</p><Link href="/timeline#event-1948">Open the 1948 timeline record <ArrowRight size={15} /></Link></article></div>;
}

function MovementContent() {
  const years = new Set(["1913", "1916", "1929", "1940", "1946", "1947"]);
  const events = timeline.filter((event) => years.has(event.year));
  return <div className="movement-content"><p className="reading-copy">The archive&apos;s movement story is presented through dated events. The interpretation below is intentionally brief: the chronology supplies the sequence, while the original records and institutional sources should be consulted for fuller political context.</p><div className="movement-records">{events.map((event) => <article id={event.year === "1929" ? "fourteen-points" : event.year === "1940" ? "lahore-resolution" : event.year === "1946" ? "negotiations" : "political-leadership"} key={event.year}><time>{event.date}</time><h2 className="serif">{event.title}</h2><p>{event.description}</p><p className="editorial-note"><strong>Record note:</strong> {event.detail}</p><Link href={`/timeline#event-${event.year}`}>Open timeline event <ArrowRight size={15} /></Link></article>)}</div></div>;
}

function SpeechesContent() {
  return <><SpeechEngagement /><div className="speech-records">{speechRecords.map((record) => <article id={record.id} key={record.id}><div><p className="eyebrow">{record.date} · {record.topic}</p><h2 className="serif">{record.title}</h2><span className="record-type">{record.kind}</span><p className="reading-copy">{record.summary}</p>{record.id === "constituent-assembly-1947" && <blockquote>“You are free; you are free to go to your temples, you are free to go to your mosques or to any other place of worship in this State of Pakistan.”<footer>Excerpt as displayed in the existing archive · {record.date}</footer></blockquote>}<TrackedExternalLink className="text-link" href={record.source} recordId={record.id}>{record.sourceName} <ExternalLink size={14} /></TrackedExternalLink><p className="small-note">The two remaining entries are editorial summaries, not speech transcripts.</p></div></article>)}</div></>;
}

function QuotationsContent() {
  return <><p className="source-status">These 11 quotation records are preserved from the previous archive with their original citations. The quotations and attributions have not been independently verified during this implementation; consult each linked source before quoting or republishing.</p><div className="quotation-list">{quotationRecords.map((record) => <article id={record.id} key={record.id}><p className="eyebrow">{record.topic} · {record.date}</p><blockquote>“{record.text}”</blockquote><p className="quotation-context">{record.occasion}</p><p className="citation-line">Citation carried from existing archive: <a href={record.source} target="_blank" rel="noreferrer">{record.sourceName} <ExternalLink size={14} /></a></p><ShareTextButtons title={record.title} text={`“${record.text}” — ${record.occasion}, ${record.date}. Citation: ${record.source}`} /></article>)}</div></>;
}

function PeopleContent() {
  const records = [
    { id: "fatima-jinnah", title: "Fatima Jinnah", image: "/images/fatima-jinnah.jpg", alt: "Archival portrait of Fatima Jinnah", description: "Jinnah's sister and an important public figure and advocate in Pakistan's early history.", related: "/archive#family", source: "https://en.wikipedia.org/wiki/Fatima_Jinnah", sourceName: "Existing image-record reference · Wikipedia" },
    { id: "liaquat-ali-khan", title: "Liaquat Ali Khan", image: "/images/liaquat-ali-khan.jpg", alt: "Archival portrait of Liaquat Ali Khan, 1945", description: "Jinnah's principal lieutenant and Pakistan's first prime minister.", related: "/timeline#event-1947", source: "https://commons.wikimedia.org/wiki/File:Liaquat_Ali_Khan_1945.jpg", sourceName: "Wikimedia Commons image record" },
  ];
  return <div className="people-record-grid">{records.map((person) => <article id={person.id} key={person.id}><div className="people-record-image"><Image src={person.image} alt={person.alt} fill sizes="(max-width: 700px) 100vw, 40vw" /></div><div><h2 className="serif">{person.title}</h2><p>{person.description}</p><Link href={person.related}>Related historical record <ArrowRight size={15} /></Link><p className="small-note">Image/reference: <a href={person.source} target="_blank" rel="noreferrer">{person.sourceName}</a>. Verify rights and historical claims at the original record.</p></div></article>)}</div>;
}

function PlacesContent() {
  const places = [
    { id: "wazir-mansion", title: "Wazir Mansion", place: "Karachi", image: "/images/wazir-mansion.webp", alt: "Wazir Mansion in Karachi", description: "A place associated with Jinnah's birth and childhood in the existing archive record.", galleryId: "wazir", event: "/timeline#event-1876", biography: "/biography#early-life", source: "https://commons.wikimedia.org/wiki/File:PK_Karachi_asv2020-02_img28_Wazir_Mansion.jpg", license: "CC BY-SA 3.0 — confirm terms at source" },
    { id: "mazar-e-quaid", title: "Mazar-e-Quaid", place: "Karachi", image: "/images/mazar-e-quaid.webp", alt: "Mazar-e-Quaid in Karachi", description: "The mausoleum of Muhammad Ali Jinnah, linked in the archive to the account of his death in 1948.", galleryId: "mazar", event: "/timeline#event-1948", biography: "/biography#final-years", source: "https://commons.wikimedia.org/wiki/File:PK_Karachi_asv2020-02_img52_Mazar-e-Quaid.jpg", license: "CC BY-SA 3.0 — confirm terms at source" },
  ];
  return <div className="place-records">{places.map((place) => <article id={place.id} key={place.id}><figure><Image src={place.image} alt={place.alt} fill sizes="(max-width: 760px) 100vw, 44vw" /><figcaption>{place.title} · {place.place}</figcaption></figure><div><p className="eyebrow">Historical place · {place.place}</p><h2 className="serif">{place.title}</h2><p className="reading-copy">{place.description}</p><div className="related-records"><Link href={`/gallery#photo-${place.galleryId}`}>View photograph record</Link><Link href={place.event}>Related timeline event</Link><Link href={place.biography}>Related biography chapter</Link></div><p className="small-note">Image source: <a href={place.source} target="_blank" rel="noreferrer">Wikimedia Commons record</a>. Rights note: {place.license}.</p></div></article>)}</div>;
}

function DocumentsContent() {
  return <><p className="reading-copy">The links below are external institutional collections and records listed in the existing archive. Their availability and item-level contents should be checked at the source institution.</p><div className="document-list">{documentRecords.map(([title, date, institution, url], index) => <article key={title}><span>{String(index + 1).padStart(2, "0")}</span><div><h2 className="serif">{title}</h2><p>{date} · {institution}</p></div><a href={url} target="_blank" rel="noreferrer">Open source <ExternalLink size={15} /></a></article>)}</div></>;
}

function SourcesContent() {
  return <><div className="source-method"><h2 className="serif">Reading the archive carefully</h2><ul><li>Dates and event summaries are drawn from the existing timeline dataset.</li><li>Direct quotations, speech excerpts, and editorial summaries are labeled separately where the current record allows.</li><li>Translations are not treated as original-language transcripts. Urdu text in the legacy archive needs source and encoding review before publication.</li><li>Image rights vary by record; an image appearing here does not by itself establish reuse permission.</li><li>The source links below were carried over from the repository. This implementation does not claim each citation has been independently verified.</li></ul></div><div className="source-list">{sourceRecords.map(([name, url, description]) => <article key={url}><div><h2 className="serif">{name}</h2><p>{description}</p></div><a href={url} target="_blank" rel="noreferrer">Visit institution <ExternalLink size={15} /></a></article>)}</div></>;
}

export default async function CollectionPage({ params }) {
  const { collection } = await params;
  const info = collections[collection];
  if (!info) notFound();
  return <div className={`editorial-page collection-page collection-${collection}`}><Breadcrumb title={info.title} /><header className="editorial-hero container-wide"><p className="eyebrow">{info.eyebrow}</p><h1 className="serif">{info.title}</h1><p className="reading-copy">{info.description}</p></header><section className="container-wide collection-body" aria-label={info.title}>{collection === "biography" && <BiographyContent />}{collection === "movement" && <MovementContent />}{collection === "speeches" && <SpeechesContent />}{collection === "quotations" && <QuotationsContent />}{collection === "gallery" && <GalleryExplorer />}{collection === "people" && <PeopleContent />}{collection === "places" && <PlacesContent />}{collection === "documents" && <DocumentsContent />}{collection === "sources" && <SourcesContent />}</section><nav className="related-navigation container-wide" aria-label="Related archive sections"><Link href="/timeline">Timeline <ArrowRight size={15} /></Link><Link href="/journey">Guided journey <ArrowRight size={15} /></Link><Link href="/archive">Full preserved archive <ArrowRight size={15} /></Link></nav></div>;
}
