import Image from "next/image";
import Link from "next/link";
import { photos } from "@/data/gallery";
import TrackedExternalLink from "@/components/TrackedExternalLink";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { journeyChapters } from "@/data/journey";
import JourneyNavigation from "@/components/JourneyNavigation";
import KnowledgeCheck from "@/components/KnowledgeCheck";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Guided Journey",
  description: "A concise, self-paced historical journey through six periods in Muhammad Ali Jinnah's life and public leadership.",
  path: "/journey",
});

export default function JourneyPage() {
  return (
    <div className="editorial-page journey-page">
      <header className="editorial-hero container-wide">
        <p className="eyebrow">A self-paced introduction · about 2–3 minutes</p>
        <h1 className="serif">Six chapters in a life of public purpose.</h1>
        <p className="reading-copy">How did a barrister who helped two parties find common ground come to lead the movement for Pakistan?</p>
      </header>
      <JourneyNavigation chapters={journeyChapters.map(({ id, navTitle }) => ({ id, navTitle }))} />
      <div className="journey-chapters container-wide">
        {journeyChapters.map((chapter, index) => {
          const photo = photos[chapter.photo];
          return (
            <article className="journey-chapter" id={chapter.id} key={chapter.id}>
              <figure className="journey-chapter-image">
                <Link href={`/gallery#photo-${photo.id}`} style={{ aspectRatio: photo.imageAspectRatio }}>
                  <Image src={photo.image} alt={photo.alt} fill sizes="(max-width: 760px) 90vw, 36vw" style={{ objectFit: "contain", objectPosition: photo.imagePosition }} />
                </Link>
                <figcaption>{photo.title} · {photo.id === "jinnah-1945" ? "Later portrait" : photo.id === "liaquat" ? "Before independence" : photo.date} {photo.licenseUrl && "· A.Savin"}</figcaption>
              </figure>
              <div className="journey-chapter-copy">
                <p className="eyebrow">Chapter {String(index + 1).padStart(2, "0")} · {chapter.period}</p>
                <h2 className="serif">{chapter.title}</h2>
                <p className="reading-copy">{chapter.summary}</p>
                <div className="journey-meaning"><p>{chapter.meaning}</p></div>
                <Link className="text-link" href={chapter.related}>{chapter.link} <ArrowRight size={16} /></Link>
                <p className="journey-source">
                  <TrackedExternalLink href={chapter.source.url} recordId={chapter.id}>
                    {chapter.source.name} <ArrowUpRight size={13} aria-hidden="true" />
                  </TrackedExternalLink>
                </p>
              </div>
            </article>
          );
        })}
      </div>
      <div id="journey-quiz"><KnowledgeCheck variant="journey" /></div>
      <nav className="related-navigation container-wide" aria-label="Continue exploring">
        <Link href="/timeline">Explore the timeline <ArrowRight size={16} /></Link>
        <Link href="/archive">Browse all collections <ArrowRight size={16} /></Link>
      </nav>
    </div>
  );
}
