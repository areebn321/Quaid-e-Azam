import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight, BookOpen, Clock3, Landmark, Search, Users } from "lucide-react";
import KnowledgeCheck from "@/components/KnowledgeCheck";
import TrackedExternalLink from "@/components/TrackedExternalLink";
import LegacyHashRedirect from "@/components/LegacyHashRedirect";
import { timeline } from "@/data/timeline";
import { gallery } from "@/data/gallery";
import { speechRecords } from "@/data/journey";

const highlights = [timeline[5], timeline[9], timeline[11], timeline[12]];
const featuredPhoto = gallery.find((item) => item.id === "lahore-1940");
const featuredSpeech = speechRecords[0];

const archivePaths = [
  { title: "Biography", description: "A fuller account of Jinnah's life, education, legal career, and public work.", href: "/biography", icon: BookOpen },
  { title: "People", description: "Family and associates who appear across the historical record.", href: "/people", icon: Users },
  { title: "Places", description: "Sites connected to Jinnah's life and Pakistan's national memory.", href: "/places", icon: Landmark },
  { title: "Browse all records", description: "Open the full archive or search events, dates, people, quotations, speeches, and photographs.", href: "/archive", icon: Search },
];

export const metadata = {
  title: "Home",
  description: "Discover Muhammad Ali Jinnah's life and leadership through a guided historical journey and a carefully sourced digital archive.",
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <>
      <LegacyHashRedirect />
      <section id="home" className="home-hero">
        <div className="home-hero-image">
          <Image src="/images/jinnah-1945.png" alt="Archival portrait of Muhammad Ali Jinnah, 1945" fill priority sizes="(max-width: 760px) 85vw, 54vw" style={{ objectFit: "contain", objectPosition: "right bottom" }} />
        </div>
        <div className="container-wide home-hero-content">
          <p className="eyebrow">Muhammad Ali Jinnah · 1876–1948</p>
          <h1 className="serif">A life shaped<br />by <span>principle.</span></h1>
          <p className="home-hero-deck">Follow the lawyer, political leader, and founder of Pakistan through the decisions and events that shaped a nation.</p>
          <div className="home-hero-actions">
            <Link className="button button-primary" href="/journey">Start the 2–3 minute journey <ArrowRight size={17} /></Link>
            <Link className="button button-secondary" href="/archive">Explore the full archive <ArrowUpRight size={16} /></Link>
          </div>
          <p className="hero-note"><Clock3 size={14} /> Read at your own pace · skip or revisit any chapter</p>
        </div>
        <a className="hero-scroll" href="#introduction" aria-label="Continue to the introduction"><ArrowDown size={18} /></a>
      </section>

      <section id="introduction" className="home-intro section-shell">
        <div className="container-wide home-intro-grid">
          <div>
            <p className="eyebrow">The person behind the public record</p>
            <h2 className="serif">From the bar to the founding of a state.</h2>
          </div>
          <div>
            <p className="reading-copy">Muhammad Ali Jinnah was a barrister and constitutional politician whose public life culminated in leading the Pakistan Movement. This archive follows that life through dated events, historical addresses, photographs, and records.</p>
            <div className="intro-dates"><span><small>Born</small><strong>25 December 1876 · Karachi</strong></span><span><small>Died</small><strong>11 September 1948 · Karachi</strong></span></div>
            <Link className="text-link" href="/biography">Read the biography <ArrowRight size={16} /></Link>
          </div>
        </div>
      </section>

      <section className="question-section">
        <div className="container-wide question-inner">
          <span className="question-mark" aria-hidden="true">?</span>
          <div><p className="eyebrow">A question to carry through the story</p><h2 className="serif">How did constitutional politics become a movement for a new state?</h2><p>Begin with the Fourteen Points of 1929, then follow the Lahore Resolution and the negotiations that preceded independence.</p></div>
          <Link className="text-link" href="/timeline#event-1929">Follow the milestones <ArrowRight size={16} /></Link>
        </div>
      </section>

      <section className="journey-preview section-shell" aria-labelledby="journey-preview-title">
        <div className="container-wide">
          <div className="section-heading-row"><div><p className="eyebrow">A guided reading</p><h2 id="journey-preview-title" className="serif">Six chapters. One changing political landscape.</h2></div><Link className="text-link" href="/journey">Open the journey <ArrowRight size={16} /></Link></div>
          <div className="journey-preview-track" aria-label="Journey chapter preview">
            {[
              ["01", "Early life", "Karachi and education"],
              ["02", "The law", "A constitutional career"],
              ["03", "Politics", "Negotiation and representation"],
              ["04", "Movement", "The Lahore Resolution"],
              ["05", "Independence", "A new state's first year"],
              ["06", "Legacy", "Reading the public record"],
            ].map(([number, title, description]) => <Link key={number} href={`/journey#${["early-life", "the-law", "constitutional-programme", "movement", "independence", "legacy"][Number(number) - 1]}`}><span>{number}</span><strong>{title}</strong><small>{description}</small></Link>)}
          </div>
        </div>
      </section>

      <section className="home-timeline section-shell" aria-labelledby="home-timeline-title">
        <div className="container-wide">
          <div className="section-heading-row"><div><p className="eyebrow">Selected milestones · 1913–1948</p><h2 id="home-timeline-title" className="serif">A story in dates</h2></div><Link className="text-link" href="/timeline">Explore all 13 events <ArrowRight size={16} /></Link></div>
          <ol className="milestone-list">
            {highlights.map((event) => <li key={event.year}><Link href={`/timeline#event-${event.year}`}><time>{event.year}</time><span><strong>{event.title}</strong><small>{event.date} · {event.description}</small></span><ArrowUpRight size={17} aria-hidden="true" /></Link></li>)}
          </ol>
        </div>
      </section>

      <section className="featured-record section-shell" aria-labelledby="featured-record-title">
        <div className="container-wide featured-record-grid">
          <Link href={`/gallery#photo-${featuredPhoto.id}`} className="featured-photo">
            <Image src={featuredPhoto.image} alt={featuredPhoto.title} fill sizes="(max-width: 760px) 100vw, 48vw" />
            <span className="photo-caption"><strong>{featuredPhoto.title}</strong><small>{featuredPhoto.date} · {featuredPhoto.photographer}</small></span>
          </Link>
          <div className="featured-speech">
            <p className="eyebrow">A speech in context · {featuredSpeech.date}</p>
            <h2 id="featured-record-title" className="serif">The Constituent Assembly address</h2>
            <p className="reading-copy">Jinnah addressed Pakistan&apos;s first Constituent Assembly on 11 August 1947. The archive marks this record as a speech excerpt and links to the National Assembly of Pakistan source.</p>
            <p className="source-note">Source: <TrackedExternalLink href={featuredSpeech.source} recordId={featuredSpeech.id}>{featuredSpeech.sourceName}</TrackedExternalLink></p>
            <Link className="text-link" href="/speeches#constituent-assembly-1947">Read the speech record <ArrowRight size={16} /></Link>
          </div>
        </div>
      </section>

      <section className="archive-pathways section-shell" aria-labelledby="archive-pathways-title">
        <div className="container-wide">
          <p className="eyebrow">Go deeper</p><h2 id="archive-pathways-title" className="serif">Choose a path through the archive.</h2>
          <div className="pathway-list">{archivePaths.map(({ title, description, href, icon: Icon }) => <Link key={title} href={href}><Icon size={20} aria-hidden="true" /><span><strong>{title}</strong><small>{description}</small></span><ArrowRight size={17} aria-hidden="true" /></Link>)}</div>
        </div>
      </section>

      <KnowledgeCheck />

      <section className="home-closing section-shell"><div className="container-wide"><p className="eyebrow">Continue with the evidence</p><h2 className="serif">Explore the record. Read the sources. Form your own understanding.</h2><div><Link className="button button-primary" href="/archive">Open the full historical archive <ArrowUpRight size={16} /></Link><Link className="text-link" href="/sources">View source notes <ArrowRight size={16} /></Link></div></div></section>
    </>
  );
}
