import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ExternalLink } from "lucide-react";
import GalleryExplorer from "@/components/GalleryExplorer";
import ShareTextButtons from "@/components/ShareTextButtons";
import SpeechEngagement from "@/components/SpeechEngagement";
import TrackedExternalLink from "@/components/TrackedExternalLink";
import { biography } from "@/data/biography";
import { documentRecords, sourceRecords } from "@/data/research";
import { assemblyExcerpt, quotationCredit, quotationRecords, speechRecords } from "@/data/journey";
import { timeline, eventSources } from "@/data/timeline";
import { gallery } from "@/data/gallery";
import { pageMetadata } from "@/lib/site";

const collections = {
  biography: { title: "Biography", eyebrow: "Muhammad Ali Jinnah", description: "Trace Jinnah’s life through a school register, court records, family history and the debates that shaped Pakistan.", canonical: "/biography" },
  movement: { title: "Pakistan Movement", eyebrow: "Political context", description: "How did a joint campaign for self-government become a demand for Pakistan?", canonical: "/movement" },
  speeches: { title: "Speeches and Addresses", eyebrow: "Historical addresses", description: "Read what Jinnah asked of lawmakers and educators in Pakistan’s first months.", canonical: "/speeches" },
  quotations: { title: "Quotations", eyebrow: "Attributed quotations", description: "Explore Jinnah’s words on citizenship, education and public service. Each passage includes its occasion and source.", canonical: "/quotations" },
  gallery: { title: "Photographs", eyebrow: "The photograph collection", description: "Explore portraits, a gathering in Lahore and two landmarks in Karachi. Select a photograph to see it in full.", canonical: "/gallery" },
  people: { title: "People", eyebrow: "Family and associates", description: "People connected to Jinnah's life and political work, linked to the records where they appear.", canonical: "/people" },
  places: { title: "Historical Places", eyebrow: "Places in the record", description: "Visit two Karachi landmarks through photographs, from the home associated with Jinnah’s childhood to his mausoleum.", canonical: "/places" },
  documents: { title: "Historical Documents", eyebrow: "Institutional collections", description: "Read the Assembly address or follow Jinnah’s work through his papers and the National Archives.", canonical: "/documents" },
  sources: { title: "Sources and Research Notes", eyebrow: "How to read this archive", description: "Find the speeches, collections and historical accounts behind the stories.", canonical: "/sources" },
};

export function generateStaticParams() {
  return Object.keys(collections).map((collection) => ({ collection }));
}

export async function generateMetadata({ params }) {
  const { collection } = await params;
  const info = collections[collection];
  if (!info) return {};
  return pageMetadata({ title: info.title, description: info.description, path: info.canonical });
}

function Breadcrumb({ title }) {
  return <nav className="breadcrumbs container-wide" aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">/</span><span aria-current="page">{title}</span></nav>;
}

function BiographyContent() {
  return <div className="bio-chapters">{biography.map(section => (
    <article id={section.id} key={section.id}>
      <p className="eyebrow">{section.period}</p>
      <h2 className="serif">{section.title}</h2>
      {section.paragraphs.map(paragraph => <p className="reading-copy" key={paragraph}>{paragraph}</p>)}
      <div className="bio-source">{section.sources.map(([name, href]) =>
        <TrackedExternalLink key={href} href={href} recordId={section.id}>{name} <ExternalLink size={13} /></TrackedExternalLink>
      )}</div>
      <Link href={section.related}>{section.link} <ArrowRight size={15} /></Link>
    </article>
  ))}</div>;
}

function MovementContent() {
  const years = new Set(["1913", "1916", "1929", "1940", "1946", "1947"]);
  const events = timeline.filter((event) => years.has(event.year));
  const eventIds = { "1913": "political-leadership", "1916": "lucknow-pact-1916", "1929": "fourteen-points", "1940": "lahore-resolution", "1946": "negotiations", "1947": "independence-1947" };
  return <div className="movement-content"><p className="reading-copy">In Lucknow in 1916, Congress and the Muslim League agreed on how to share power. By 1940, the League wanted independent states. These six events trace the change.</p><div className="movement-records">{events.map((event) => <article id={eventIds[event.year]} key={event.year}><time>{event.date}</time><h2 className="serif">{event.title}</h2><p>{event.description}</p><p className="editorial-note"><strong>In context:</strong> {event.detail}</p><Link href={`/timeline#event-${event.year}`}>Open timeline event <ArrowRight size={15} /></Link><div className="bio-source"><TrackedExternalLink href={eventSources[event.year].url} recordId={event.year}>{eventSources[event.year].name} <ExternalLink size={13} /></TrackedExternalLink></div></article>)}</div></div>;
}

function SpeechesContent() {
  return <><SpeechEngagement /><div className="speech-records">{speechRecords.map((record) => <article id={record.id} key={record.id}><div><p className="eyebrow">{record.date} · {record.topic}</p><h2 className="serif">{record.title}</h2><span className="record-type">{record.kind}</span><p className="reading-copy">{record.summary}</p>{record.id === "constituent-assembly-1947" && <blockquote lang="en">“{assemblyExcerpt}”<footer>English excerpt · National Assembly transcript · {record.date}</footer></blockquote>}<TrackedExternalLink className="text-link" href={record.source} recordId={record.id}>{record.sourceName} <ExternalLink size={14} /></TrackedExternalLink>
    {record.additionalSources?.map(source => <p key={source.url}><TrackedExternalLink className="text-link" href={source.url} recordId={record.id}>{source.name} <ExternalLink size={14} /></TrackedExternalLink></p>)}
  </div></article>)}</div></>;
}

function QuotationsContent() {
  return <><p className="source-status">The English excerpts below come from transcripts and later collections. Notes flag differences in wording and uncertain attributions.</p><div className="quotation-list">{quotationRecords.map((record) => <article id={record.id} key={record.id}><p className="eyebrow">{record.topic} · {record.date}</p><blockquote lang="en">“{record.text}”</blockquote><p className="quotation-context">{record.occasion}</p><p className="citation-line"><TrackedExternalLink href={record.source} recordId={record.id}>{record.sourceName} <ExternalLink size={14} /></TrackedExternalLink></p>{record.additionalSources?.map((source) => <p className="citation-line" key={source.url}>Additional reference: <TrackedExternalLink href={source.url} recordId={record.id}>{source.name} <ExternalLink size={14} /></TrackedExternalLink></p>)}<p className="quotation-provenance">{record.provenance}</p><ShareTextButtons title={record.title} text={quotationCredit(record)} /></article>)}</div></>;
}

function PeopleContent() {
  const records = [
    { id: "fatima-jinnah", title: "Fatima Jinnah", photo: gallery.find((item) => item.id === "fatima"), description: "Jinnah's sister and a public figure in Pakistan's early history.", related: "/archive#family", historicalSource: "https://pid.gov.pk/site/press_detail/33185", historicalSourceName: "Government of Pakistan statement on Fatima Jinnah" },
    { id: "liaquat-ali-khan", title: "Liaquat Ali Khan", photo: gallery.find((item) => item.id === "liaquat"), description: "A close colleague of Jinnah and Pakistan's first Prime Minister.", related: "/timeline#event-1947", historicalSource: "https://www.pmo.gov.pk/messageDetail.php?message_id=116", historicalSourceName: "Prime Minister's Office of Pakistan" },
  ];
  return <div className="people-record-grid">{records.map((person) => <article id={person.id} key={person.id}><figure className="people-record-image" style={{ aspectRatio: person.photo.imageAspectRatio }}><Image src={person.photo.image} alt={person.photo.alt} fill sizes="(max-width: 700px) 100vw, 40vw" style={{ objectFit: person.photo.imageFit, objectPosition: person.photo.imagePosition }} /></figure><div><h2 className="serif">{person.title}</h2><p>{person.description}</p><Link href={person.related}>Related historical record <ArrowRight size={15} /></Link><p className="small-note">{person.photo.imageCaption}</p><p className="small-note"><TrackedExternalLink href={person.historicalSource} recordId={person.id}>{person.historicalSourceName}</TrackedExternalLink>.</p><p className="small-note"> <TrackedExternalLink href={person.photo.source} recordId={person.id}>{person.photo.sourceLabel}</TrackedExternalLink>. {person.photo.photographer}. {person.photo.license}</p></div></article>)}</div>;
}

function PlacesContent() {
  const places = [
    { id: "wazir-mansion", title: "Wazir Mansion", place: "Karachi", image: gallery.find((item) => item.id === "wazir"), description: "The family home associated with Jinnah’s childhood in Karachi is now a museum.", event: "/timeline#event-1876", biography: "/biography#early-life" },
    { id: "mazar-e-quaid", title: "Mazar-e-Quaid", place: "Karachi", image: gallery.find((item) => item.id === "mazar"), description: "Jinnah died in Karachi in September 1948. His mausoleum marks his burial place in the city.", event: "/timeline#event-1948", biography: "/biography#final-years" },
  ];
  return <div id="karachi" className="place-records">{places.map((place) => <article id={place.id} key={place.id}><figure style={{ aspectRatio: place.image.imageAspectRatio }}><Image src={place.image.image} alt={place.image.alt} fill sizes="(max-width: 760px) 100vw, 44vw" style={{ objectFit: place.image.imageFit, objectPosition: place.image.imagePosition }} /><figcaption>{place.image.imageCaption}</figcaption></figure><div><p className="eyebrow">Historical place · {place.place}</p><h2 className="serif">{place.title}</h2><p className="reading-copy">{place.description}</p><div className="related-records"><Link href={`/gallery#photo-${place.image.id}`}>View photograph record</Link><Link href={place.event}>Related timeline event</Link><Link href={place.biography}>Related biography chapter</Link></div><p className="small-note"> <TrackedExternalLink href={place.image.source} recordId={place.id}>{place.image.sourceLabel}</TrackedExternalLink>. Photographer: {place.image.photographer}. <a href={place.image.licenseUrl} target="_blank" rel="noreferrer">{place.image.license}</a></p></div></article>)}</div>;
}

function DocumentsContent() {
  return <><div className="document-list">{documentRecords.map(([title, date, institution, url], index) => <article id={`document-${index + 1}`} key={title}><span>{String(index + 1).padStart(2, "0")}</span><div><h2 className="serif">{title}</h2><p>{date} · {institution}</p></div><TrackedExternalLink href={url} recordId={`reference-${index+1}`}>Open source <ExternalLink size={15} /></TrackedExternalLink></article>)}</div></>;
}

function SourcesContent() {
  return <><div className="source-method"><h2 className="serif">How to read these records</h2><ul><li>A direct quotation matches wording in a linked transcript. An excerpt is only part of a longer address.</li><li>Editorial summaries and paraphrases explain the speaker’s ideas in our own words.</li><li>The speeches here are in English. No verified Urdu translation is available for these selections.</li><li>Each photograph has a source and license note. Fatima Jinnah’s matching file record marks the photograph public domain in Pakistan, but does not establish U.S. copyright status.</li><li>A later collection may differ from the original speech. Follow the source links to compare versions.</li></ul></div><div className="source-list">{sourceRecords.map(([name, url, description], index) => <article id={`source-${index + 1}`} key={url}><div><h2 className="serif">{name}</h2><p>{description}</p></div><TrackedExternalLink href={url} recordId={`reference-${index+1}`}>Open record <ExternalLink size={15} /></TrackedExternalLink></article>)}</div></>;
}

export default async function CollectionPage({ params }) {
  const { collection } = await params;
  const info = collections[collection];
  if (!info) notFound();
  return <div className={`editorial-page collection-page collection-${collection}`}><Breadcrumb title={info.title} /><header className="editorial-hero container-wide"><p className="eyebrow">{info.eyebrow}</p><h1 className="serif">{info.title}</h1><p className="reading-copy">{info.description}</p></header><section className="container-wide collection-body" aria-label={info.title}>{collection === "biography" && <BiographyContent />}{collection === "movement" && <MovementContent />}{collection === "speeches" && <SpeechesContent />}{collection === "quotations" && <QuotationsContent />}{collection === "gallery" && <GalleryExplorer />}{collection === "people" && <PeopleContent />}{collection === "places" && <PlacesContent />}{collection === "documents" && <DocumentsContent />}{collection === "sources" && <SourcesContent />}</section><nav className="related-navigation container-wide" aria-label="Related archive sections"><Link href="/timeline">Timeline <ArrowRight size={15} /></Link><Link href="/journey">Guided journey <ArrowRight size={15} /></Link><Link href="/archive">Archive directory <ArrowRight size={15} /></Link></nav></div>;
}
