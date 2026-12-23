import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Clock3 } from "lucide-react";
import { journeyChapters } from "@/data/journey";
import JourneyNavigation from "@/components/JourneyNavigation";

export const metadata = {
  title: "Guided Journey",
  description: "A concise, self-paced historical journey through six periods in Muhammad Ali Jinnah's life and public leadership.",
  alternates: { canonical: "/journey" },
};

export default function JourneyPage() {
  return (
    <div className="editorial-page journey-page">
      <header className="editorial-hero container-wide">
        <p className="eyebrow">A guided historical reading · about 2–3 minutes</p>
        <h1 className="serif">Six chapters in a life of public purpose.</h1>
        <p className="reading-copy">Read in order, jump to any chapter, or leave for a detailed record at any time. This short route is an introduction; the linked archive holds fuller material.</p>
        <div className="journey-meta"><Clock3 size={15} /> Self-paced. No forced scrolling or saved score.</div>
      </header>
      <JourneyNavigation chapters={journeyChapters} />
      <div className="journey-chapters container-wide">
        {journeyChapters.map((chapter, index) => <article className="journey-chapter" id={chapter.id} key={chapter.id}>
          <div className="journey-chapter-image"><Image src={chapter.image} alt={chapter.alt} fill sizes="(max-width: 760px) 100vw, 40vw" /><span className="journey-image-period">{chapter.period}</span></div>
          <div className="journey-chapter-copy"><p className="eyebrow">Chapter {String(index + 1).padStart(2, "0")} · {chapter.period}</p><h2 className="serif">{chapter.title}</h2><p className="reading-copy">{chapter.summary}</p><div className="journey-meaning"><strong>Why this chapter matters</strong><p>{chapter.meaning}</p></div><Link className="text-link" href={chapter.related}>Explore related records <ArrowRight size={16} /></Link></div>
        </article>)}
      </div>
      <section className="journey-end container-wide"><p className="eyebrow">Continue exploring</p><h2 className="serif">The journey is an introduction. The archive holds the detail.</h2><div><Link className="button button-primary" href="/timeline">Open the full timeline <ArrowRight size={16} /></Link><Link className="text-link" href="/archive">Browse the preserved archive <ArrowUpRight size={16} /></Link></div></section>
    </div>
  );
}
