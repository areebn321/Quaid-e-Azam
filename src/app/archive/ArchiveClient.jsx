"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowDown,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Copy,
  ExternalLink,
  Share2,
  X,
} from "lucide-react";
import Reveal from "@/components/animations/Reveal";
import { timeline } from "@/data/timeline";
import { gallery } from "@/data/gallery";

const speeches = [
  {
    title: "Address to the Constituent Assembly",
    date: "11 August 1947",
    location: "Karachi",
    topic: "Constitutional governance",
    excerpt:
      "You are free; you are free to go to your temples, you are free to go to your mosques or to any other place of worship in this State of Pakistan. You may belong to any religion or caste or creed—that has nothing to do with the business of the State.",
    urdu: "آپ آزاد ہیں؛ آپ اپنے مندر یا مسجد یا دیگر عبادت گاہ جانے کے لیے آزاد ہیں۔ آپ کسی مذہب، ذات یا عقیدے سے تعلق رکھتے ہوں—یہ ریاست کے کام سے متعلق نہیں۔",
    source: "https://na.gov.pk/en/content.php?id=74",
  },
  {
    title: "Address at the Transfer of Power Ceremony",
    date: "14 August 1947",
    location: "Karachi",
    topic: "Independence",
    excerpt:
      "The historical address marked Pakistan's emergence as an independent Dominion and Jinnah's assumption of constitutional office.",
    urdu: "یہ خطاب پاکستان کے آزاد ڈومینئن کے طور پر وجود اور قائداعظم کے آئینی منصب کے حوالے کا تاریخی ریکارڈ ہے۔",
    source: "https://pid.gov.pk/site/profile/1",
  },
  {
    title: "Message on Education",
    date: "1947–1948",
    location: "Pakistan",
    topic: "Education",
    excerpt:
      "Jinnah repeatedly emphasized education, particularly scientific and technical education, as essential to national development.",
    urdu: "قائداعظم نے تعلیم، خاص طور پر سائنسی اور تکنیکی تعلیم، کو قومی ترقی کے لیے بنیادی قرار دیا۔",
    source: "https://fromjinnahtoquaid.gov.pk/",
  },
];
const quotes = [
  {
    text: "You are free; you are free to go to your temples, you are free to go to your mosques or to any other place of worship in this State of Pakistan.",
    category: "Justice",
    author: "Quaid-e-Azam Muhammad Ali Jinnah",
    date: "11 August 1947",
    occasion:
      "Presidential Address to the First Constituent Assembly of Pakistan",
    source: "National Assembly of Pakistan",
    url: "https://na.gov.pk/en/content.php?id=74",
  },
  {
    text: "There is no doubt that the future of our State will and must greatly depend upon the type of education we give to our children.",
    category: "Education",
    author: "Quaid-e-Azam Muhammad Ali Jinnah",
    date: "Educational address, 1947",
    occasion: "Message on Education",
    source: "Quaid-i-Azam Academy",
    url: "https://fromjinnahtoquaid.gov.pk/",
  },
  {
    text: "Never forget our motto: Unity, Discipline and Faith.",
    category: "Unity",
    author: "Quaid-e-Azam Muhammad Ali Jinnah",
    date: "30 October 1947",
    occasion: "Broadcast Address, Radio Pakistan, Lahore",
    source: "The Light",
    url: "https://alahmadiyya.org/wp-content/uploads/magazines/english/the-light-pakistan/1947/the-light-19470908.pdf",
  },
  {
    text: "I have no doubt that with Unity, Faith and Discipline we will compare with any nation of the world.",
    category: "Faith",
    author: "Quaid-e-Azam Muhammad Ali Jinnah",
    date: "28 December 1947",
    occasion: "Address to the Nation",
    source: "Dawn",
    url: "https://www.dawn.com/news/1362296",
  },
  {
    text: "I sincerely hope that with your support and your co-operation we shall make this Constituent Assembly an example to the world.",
    category: "Leadership",
    author: "Quaid-e-Azam Muhammad Ali Jinnah",
    date: "11 August 1947",
    occasion:
      "Presidential Address to the First Constituent Assembly of Pakistan",
    source: "National Assembly of Pakistan",
    url: "https://na.gov.pk/en/content.php?id=74",
  },
  {
    text: "My guiding principle will be justice and complete impartiality, and I am sure that with your support and co-operation, I can look forward to Pakistan becoming one of the greatest nations of the world.",
    category: "Justice",
    author: "Quaid-e-Azam Muhammad Ali Jinnah",
    date: "11 August 1947",
    occasion:
      "Presidential Address to the First Constituent Assembly of Pakistan",
    source: "National Assembly of Pakistan",
    url: "https://na.gov.pk/en/content.php?id=74",
  },
  {
    text: "The Pakistan scheme is based on what Islam has taught us. Islam stands for equality of manhood. It stands for justice, fair play, nay generosity to non-Muslims, who are like brothers to us.",
    category: "Justice",
    author: "Quaid-e-Azam Muhammad Ali Jinnah",
    date: "2 November 1941",
    occasion: "Address at Aligarh",
    source: "Jinnah 150, Quaid-i-Azam University",
    url: "https://jinnah150.qau.edu.pk/quotes.php",
  },
  {
    text: "Through our perseverance, labour and sacrifice we will make Pakistan a great and powerful nation. Pakistan has come to stay and no power on earth can destroy it.",
    category: "Progress",
    author: "Quaid-e-Azam Muhammad Ali Jinnah",
    date: "17 February 1948",
    occasion: "Address in Karachi",
    source: "Jinnah 150, Quaid-i-Azam University",
    url: "https://jinnah150.qau.edu.pk/quotes.php",
  },
  {
    text: "Let us now plan to build and reconstruct and regenerate our great nation and our sovereign State of Pakistan.",
    category: "Nation Building",
    author: "Quaid-e-Azam Muhammad Ali Jinnah",
    date: "31 August 1947",
    occasion: "Address at Lahore",
    source: "Jinnah 150, Quaid-i-Azam University",
    url: "https://jinnah150.qau.edu.pk/quotes.php",
  },
  {
    text: "God has given us a grand opportunity to show our worth as architects of a new State; let it not be said that we did not prove equal to the task.",
    category: "Nation Building",
    author: "Quaid-e-Azam Muhammad Ali Jinnah",
    date: "11 October 1947",
    occasion: "Address to Civil, Military and Air Force Officers",
    source: "Wikiquote",
    url: "https://en.wikiquote.org/wiki/Muhammad_Ali_Jinnah",
  },
  {
    text: "No nation can rise to the height of glory unless your women are side by side with you.",
    category: "Leadership",
    author: "Quaid-e-Azam Muhammad Ali Jinnah",
    date: "10 March 1944",
    occasion: "Address to the Muslim University Union, Aligarh",
    source: "FOSPAH Annual Report",
    url: "https://www.fospah.gov.pk/SiteImage/Downloads/AR%20%2823-24%29.pdf",
  },
];
const biography = [
  [
    "Birth and family",
    "25 December 1876",
    "Muhammad Ali Jinnah was born in Karachi to Jinnahbhai Poonja and Mithibai. Wazir Mansion is associated with his birth and childhood.",
  ],
  [
    "Childhood and early education",
    "Karachi",
    "He attended Sindh Madrasatul Islam and Christian Missionary Society High School, gaining an early education in a diverse commercial port city.",
  ],
  [
    "Journey to England",
    "1892",
    "Jinnah traveled to England for legal education and joined Lincoln's Inn, studying constitutional government and law.",
  ],
  [
    "Call to the Bar",
    "29 April 1896",
    "Called to the English Bar, Jinnah returned to British India and established a respected legal practice in Bombay.",
  ],
  [
    "Political beginnings",
    "1906 onward",
    "He entered legislative and public life and became known for disciplined argument, constitutional advocacy, and public service.",
  ],
  [
    "Congress and Muslim League",
    "1913 onward",
    "Jinnah joined the All-India Muslim League while maintaining a period of engagement across constitutional politics, later becoming its principal leader.",
  ],
  [
    "Constitutional struggle",
    "1916 · 1929",
    "He helped negotiate the Lucknow Pact and presented the Fourteen Points in 1929, emphasizing safeguards and provincial representation.",
  ],
  [
    "Pakistan Movement leadership",
    "1934–1947",
    "Jinnah reorganized the Muslim League and led it through elections and negotiations culminating in the Lahore Resolution and independence.",
  ],
  [
    "Independence",
    "14 August 1947",
    "Pakistan came into existence and Jinnah became its first Governor-General, presiding over the Constituent Assembly.",
  ],
  [
    "Final years and legacy",
    "1948",
    "Jinnah died in Karachi on 11 September 1948. His constitutional leadership and public vision remain central to Pakistan's historical memory.",
  ],
];

function ArchiveExhibit({ src, alt, caption }) {
  return (
    <figure className="archive-exhibit">
      <div><Image src={src} alt={alt} fill sizes="(max-width: 760px) 100vw, 1100px" /></div>
      <figcaption>{caption}</figcaption>
    </figure>
  );
}

export default function Home() {
  const [timelineCategory, setTimelineCategory] = useState("All");
  const [timelineIndex, setTimelineIndex] = useState(0);
  const [speechIndex, setSpeechIndex] = useState(0);
  const [quoteCategory, setQuoteCategory] = useState("All");
  const [galleryCategory, setGalleryCategory] = useState("All");
  const [lightbox, setLightbox] = useState(null);
  const lightboxTrigger = useRef(null);

  const timelineItems = useMemo(
    () =>
      timelineCategory === "All"
        ? timeline
        : timeline.filter((i) => i.category === timelineCategory),
    [timelineCategory],
  );
  const timelineCategories = [
    "All",
    ...new Set(timeline.map((i) => i.category)),
  ];
  const galleryItems = useMemo(
    () =>
      galleryCategory === "All"
        ? gallery
        : gallery.filter((i) => i.category === galleryCategory),
    [galleryCategory],
  );
  const galleryCategories = ["All", ...new Set(gallery.map((i) => i.category))];
  const visibleQuotes =
    quoteCategory === "All"
      ? quotes
      : quotes.filter((q) => q.category === quoteCategory);

  const navigateToSection = (event, id) => {
    event.preventDefault();
    document
      .getElementById(id)
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
    window.history.replaceState(null, "", `#${id}`);
  };

  const closeLightbox = useCallback(() => {
    setLightbox(null);
    requestAnimationFrame(() => lightboxTrigger.current?.focus?.());
  }, []);

  useEffect(() => {
    if (lightbox === null) return;
    const onKey = (event) => {
      if (event.key === "Escape") closeLightbox();
      if (event.key === "ArrowRight")
        setLightbox((lightbox + 1) % galleryItems.length);
      if (event.key === "ArrowLeft")
        setLightbox((lightbox - 1 + galleryItems.length) % galleryItems.length);
      if (event.key === "Tab") {
        const focusable = [...document.querySelectorAll(".lightbox-dialog button:not([disabled]), .lightbox-dialog a[href]")];
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };
    const rootOverflow = document.documentElement.style.overflow;
    const bodyOverflow = document.body.style.overflow;
    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";
    document.querySelector('.lightbox-dialog [aria-label="Close lightbox"]')?.focus();
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = rootOverflow;
      document.body.style.overflow = bodyOverflow;
    };
  }, [closeLightbox, lightbox, galleryItems.length]);

  async function copyText(text) {
    try {
      await navigator.clipboard.writeText(text);
    } catch {}
  }
  async function shareText(text) {
    if (navigator.share)
      await navigator.share({ title: "Jinnah Legacy", text });
    else copyText(text);
  }

  return (
    <div id="home">
      <section
        id="hero"
        className="museum-texture hero-cinematic"
        style={{ position: "relative", overflow: "hidden" }}
      >
        <div
          className="paper-grid"
          style={{ position: "absolute", inset: 0, opacity: 0.18 }}
        />
        <div className="hero-portrait">
          <Image
            src="/images/jinnah-1945.png"
            alt="Muhammad Ali Jinnah portrait, 1945"
            fill
            priority
            sizes="(max-width: 760px) 78vw, 700px"
          />
        </div>
        <div className="hero-caption">Karachi · 1945 · Archive portrait</div>
        <div className="container-wide hero-copy">
          <Reveal>
            <div className="eyebrow" style={{ marginBottom: 24 }}>
              Muhammad Ali Jinnah · 1876—1948
            </div>
          </Reveal>
          <Reveal delay={0.08} clip={false}>
            <h1 className="serif hero-title" style={{ margin: 0 }}>
              Jinnah
              <br />
              <span style={{ color: "var(--gold)" }}>Legacy</span>
            </h1>
          </Reveal>
          <Reveal delay={0.16}>
            <p
              className="serif hero-subtitle"
              style={{ margin: "32px 0 18px" }}
            >
              One nation. One vision.
              <br />
              An enduring legacy.
            </p>
          </Reveal>
          <Reveal delay={0.22}>
            <p
              style={{ maxWidth: 500, lineHeight: 1.8, color: "var(--muted)" }}
            >
              Discover the life, leadership, vision, and legacy of Quaid-e-Azam
              Muhammad Ali Jinnah.
            </p>
          </Reveal>
          <Reveal delay={0.28}>
            <div
              className="hero-actions"
              style={{
                display: "flex",
                gap: 12,
                marginTop: 30,
                flexWrap: "wrap",
              }}
            >
              <a
                className="hero-action hero-action-primary"
                href="#biography"
                onClick={(event) => navigateToSection(event, "biography")}
                style={{
                  height: 54,
                  padding: "0 22px",
                  background: "var(--gold)",
                  color: "var(--surface-strong)",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 12,
                  fontWeight: 800,
                }}
              >
                Explore His Legacy <ArrowRight size={17} />
              </a>
              <a
                className="hero-action hero-action-secondary"
                href="#timeline"
                onClick={(event) => navigateToSection(event, "timeline")}
                style={{
                  height: 54,
                  padding: "0 22px",
                  border: "1px solid var(--line)",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 12,
                  fontWeight: 800,
                  background: "var(--surface)",
                }}
              >
                Discover His Story
              </a>
            </div>
          </Reveal>
        </div>
        <a
          href="#introduction"
          aria-label="Scroll to introduction"
          style={{
            position: "absolute",
            zIndex: 3,
            bottom: 24,
            left: "50%",
            width: 44,
            height: 44,
            border: "1px solid var(--line)",
            borderRadius: "50%",
            display: "grid",
            placeItems: "center",
            color: "var(--gold)",
          }}
        >
          <ArrowDown size={17} />
        </a>
      </section>

      <section id="introduction" className="section scroll-section">
        <div
          className="container-wide intro-grid"
          style={{
            display: "grid",
            gridTemplateColumns: ".85fr 1.15fr",
            gap: "clamp(40px,8vw,110px)",
            alignItems: "center",
          }}
        >
          <Reveal>
            <div
              className="image-card"
              style={{ aspectRatio: "4/5", position: "relative" }}
            >
              <Image
                src="/images/jinnah-1945.png"
                alt="Muhammad Ali Jinnah, 1945"
                fill
                sizes="40vw"
                style={{ objectFit: "cover" }}
              />
              <div
                style={{
                  position: "absolute",
                  bottom: 18,
                  left: 18,
                  right: 18,
                  border: "1px solid rgba(255,255,255,.32)",
                  padding: 14,
                  color: "#f3eadc",
                  background: "rgba(18,28,33,.78)",
                }}
              >
                QUAID-E-AZAM · 1945
              </div>
            </div>
          </Reveal>
          <Reveal>
            <div className="eyebrow">The man behind the nation</div>
            <h2 className="serif section-title">Muhammad Ali Jinnah</h2>
            <p className="lead">
              Barrister, constitutionalist, statesman, and the founder of
              Pakistan. Jinnah&apos;s public life progressed from legal advocacy
              to leadership of the Pakistan Movement and the constitutional
              government of a new nation.
            </p>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 16,
                margin: "30px 0",
              }}
            >
              <div className="date-mark">
                <small>Born</small>
                <strong>25 December 1876</strong>
              </div>
              <div className="date-mark">
                <small>Died</small>
                <strong>11 September 1948</strong>
              </div>
            </div>
            <div style={{ color: "var(--muted)" }}>
              Full name:{" "}
              <strong style={{ color: "var(--ink)" }}>
                Muhammad Ali Jinnah
              </strong>{" "}
              · Father of the Nation
            </div>
          </Reveal>
        </div>
      </section>

      <section
        id="biography"
        className="section scroll-section"
        style={{ background: "var(--surface)" }}
      >
        <div className="container-wide">
          <Reveal>
            <div className="eyebrow">Complete biography</div>
            <h2 className="serif section-title">A Life of Law & Leadership</h2>
          </Reveal>
          <div
            className="biography-grid"
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(2,1fr)",
              gap: "1px",
              background: "var(--line)",
              border: "1px solid var(--line)",
              marginTop: 38,
            }}
          >
            {biography.map(([title, date, text], i) => (
              <Reveal key={title} delay={(i % 2) * 0.06}>
                <article
                  style={{
                    minHeight: 230,
                    padding: "28px",
                    background: "var(--surface-strong)",
                  }}
                >
                  <small style={{ color: "var(--gold)", fontWeight: 800 }}>
                    {String(i + 1).padStart(2, "0")} · {date}
                  </small>
                  <h3
                    className="serif"
                    style={{ fontSize: 32, margin: "18px 0 12px" }}
                  >
                    {title}
                  </h3>
                  <p style={{ color: "var(--muted)", lineHeight: 1.75 }}>
                    {text}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
          <ArchiveExhibit
            src="/images/fatima-jinnah.jpg"
            alt="Archival portrait of Fatima Jinnah"
            caption="Fatima Jinnah · family and public life"
          />
        </div>
      </section>

      <section id="timeline" className="section scroll-section">
        <div className="container-wide">
          <div
            id="timeline-3d-story"
            className="timeline-3d-story"
            aria-labelledby="timeline-title"
          >
            <div className="timeline-3d-heading">
              <Reveal>
                <div className="eyebrow">1876—1948</div>
                <h2 id="timeline-title" className="serif section-title">
                  A Life in Time
                </h2>
              </Reveal>
            </div>
            <div className="timeline-archive-intro">
              <p className="eyebrow">1876–1948 · historical chronology</p>
              <h3 className="serif">Choose a year to read its event record.</h3>
              <p>The chronology below remains available without WebGL, pinned scrolling, or motion.</p>
              <Link className="source-link" href="/timeline">Open the accessible timeline</Link>
            </div>
          </div>
          <section aria-labelledby="timeline-years-title">
            <div style={{ margin: "44px 0 24px" }}>
              <div className="eyebrow">THE HISTORICAL CHRONOLOGY</div>
              <h3
                id="timeline-years-title"
                className="serif"
                style={{
                  fontSize: "clamp(34px,5vw,58px)",
                  lineHeight: 1.05,
                  margin: "10px 0 0",
                }}
              >
                Year by Year
              </h3>
            </div>
            <div
              className="timeline-category-list"
              style={{
                display: "flex",
                gap: 8,
                overflowX: "auto",
                margin: "28px 0",
              }}
            >
              {timelineCategories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => {
                    setTimelineCategory(cat);
                    setTimelineIndex(0);
                  }}
                  className={`filter-button my-1 ${timelineCategory === cat ? "active" : ""}`}
                >
                  {cat}
                </button>
              ))}
            </div>
            <div
              className="timeline-progress"
              aria-hidden="true"
              style={{
                height: 2,
                background: "var(--line)",
                margin: "0 0 26px",
                overflow: "hidden",
              }}
            >
              <span
                style={{
                  display: "block",
                  width: "100%",
                  height: "100%",
                  background: "var(--gold)",
                  transform: `scaleX(${timelineItems.length > 1 ? timelineIndex / (timelineItems.length - 1) : 0})`,
                  transformOrigin: "left",
                }}
              />
            </div>
            <div
              className="timeline-grid"
              style={{
                display: "grid",
                gridTemplateColumns: "minmax(240px,280px) minmax(0,1fr)",
                gap: "clamp(16px,3vw,40px)",
              }}
            >
              <div
                className="timeline-year-list"
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(4,minmax(0,1fr))",
                  alignContent: "start",
                  gap: 4,
                  borderInlineStart: "1px solid var(--line)",
                }}
              >
                {timelineItems.map((item, i) => (
                  <button
                    key={item.year + item.title}
                    onClick={() => setTimelineIndex(i)}
                    style={{
                      display: "block",
                      width: "100%",
                      textAlign: "start",
                      border: 0,
                      borderInlineStart:
                        i === timelineIndex
                          ? "3px solid var(--gold)"
                          : "3px solid transparent",
                      background:
                        i === timelineIndex ? "var(--surface)" : "transparent",
                      color:
                        i === timelineIndex ? "var(--gold)" : "var(--muted)",
                      padding: "8px 4px",
                      fontFamily: "var(--font-display)",
                      fontSize: "clamp(16px,2vw,22px)",
                      minWidth: 0,
                      minHeight: 44,
                    }}
                  >
                    {item.year}
                  </button>
                ))}
              </div>
              {timelineItems[timelineIndex] && (
                <article
                  key={timelineItems[timelineIndex].title}
                  style={{
                    borderTop: "1px solid var(--gold)",
                    paddingTop: 26,
                    minHeight: 350,
                  }}
                >
                  <div className="eyebrow">
                    {timelineItems[timelineIndex].category} ·{" "}
                    {timelineItems[timelineIndex].date}
                  </div>
                  <h3
                    className="serif"
                    style={{
                      fontSize: "clamp(44px,7vw,78px)",
                      lineHeight: 1,
                      margin: "18px 0",
                    }}
                  >
                    {timelineItems[timelineIndex].title}
                  </h3>
                  <p className="lead">
                    {timelineItems[timelineIndex].description}
                  </p>
                  <p
                    style={{
                      borderInlineStart: "2px solid var(--gold)",
                      paddingInlineStart: 18,
                      lineHeight: 1.75,
                      color: "var(--muted)",
                    }}
                  >
                    {timelineItems[timelineIndex].detail}
                  </p>
                  <div style={{ display: "flex", gap: 8, marginTop: 24 }}>
                    <button
                      className="arrow-button"
                      disabled={timelineIndex === 0}
                      onClick={() => setTimelineIndex(timelineIndex - 1)}
                      aria-label="Previous timeline event"
                    >
                      <ChevronLeft size={18} />
                    </button>
                    <button
                      className="arrow-button"
                      disabled={timelineIndex === timelineItems.length - 1}
                      onClick={() => setTimelineIndex(timelineIndex + 1)}
                      aria-label="Next timeline event"
                    >
                      <ChevronRight size={18} />
                    </button>
                  </div>
                </article>
              )}
            </div>
          </section>
        </div>
      </section>

      <section
        id="movement"
        className="section scroll-section"
        style={{ background: "var(--surface)" }}
      >
        <div className="container-wide">
          <Reveal>
            <div className="eyebrow">Pakistan Movement</div>
            <h2 className="serif section-title">The Making of Pakistan</h2>
          </Reveal>
          {[
            [
              "The political setting",
              "British India faced growing demands for representative government. Muslims sought constitutional safeguards for political participation in a system with uncertain majorities.",
              "/images/jinnah-1945.png",
            ],
            [
              "Muslim League leadership",
              "Jinnah joined the All-India Muslim League in 1913 and became its principal organizer, articulating a constitutional program for Muslim-majority provinces.",
              "/images/liaquat-ali-khan.jpg",
            ],
            [
              "Lahore Resolution",
              "At the League's Lahore session on 23 March 1940, the resolution called for independent or autonomous arrangements for Muslim-majority areas.",
              "/images/lahore-working-committee-1940.jpg",
            ],
            [
              "Negotiations and independence",
              "The 1946 elections and Cabinet Mission negotiations led into partition plans. Pakistan emerged on 14 August 1947, with Jinnah as Governor-General.",
              "/images/mazar-e-quaid.webp",
            ],
          ].map(([title, text, image], i) => (
            <article
              key={title}
              className="movement-row"
              style={{
                display: "grid",
                gridTemplateColumns: i % 2 ? "1fr .9fr" : ".9fr 1fr",
                gap: "clamp(30px,7vw,80px)",
                alignItems: "center",
                padding: "48px 0",
                borderTop: "1px solid var(--line)",
              }}
            >
              <Reveal>
                <div>
                  <small style={{ color: "var(--gold)", fontWeight: 800 }}>
                    0{i + 1}
                  </small>
                  <h3
                    className="serif"
                    style={{
                      fontSize: "clamp(36px,5vw,58px)",
                      margin: "12px 0",
                    }}
                  >
                    {title}
                  </h3>
                  <p className="lead">{text}</p>
                  <a
                    href="https://www.archives.gov.pk/MajorCollections.php"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="source-link"
                  >
                    Open institutional reference
                  </a>
                </div>
              </Reveal>
              <Reveal>
                <div
                  className="image-card"
                  style={{
                    position: "relative",
                    aspectRatio: i === 3 ? "16/10" : "4/3",
                    order: i % 2 ? 0 : 0,
                  }}
                >
                  <Image
                    src={image}
                    alt={title}
                    fill
                    sizes="45vw"
                    className="image-card-image"
                    style={{ objectFit: "contain" }}
                  />
                </div>
              </Reveal>
            </article>
          ))}
          <ArchiveExhibit
            src="/images/lahore-working-committee-1940.jpg"
            alt="All-India Muslim League Working Committee at its Lahore session in March 1940"
            caption="All-India Muslim League Working Committee · Lahore session, March 1940"
          />
        </div>
      </section>

      <section id="speeches" className="section scroll-section">
        <div className="container-wide">
          <Reveal>
            <div className="eyebrow">Historical addresses</div>
            <h2 className="serif section-title">Speeches & Addresses</h2>
          </Reveal>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "260px 1fr",
              gap: 30,
              marginTop: 38,
            }}
          >
            <div>
              {speeches.map((s, i) => (
                <button
                  key={s.title}
                  onClick={() => setSpeechIndex(i)}
                  style={{
                    width: "100%",
                    textAlign: "start",
                    border: 0,
                    borderInlineStart:
                      i === speechIndex
                        ? "2px solid var(--gold)"
                        : "2px solid var(--line)",
                    background:
                      i === speechIndex ? "var(--surface)" : "transparent",
                    color: "var(--ink)",
                    padding: "18px",
                    display: "block",
                  }}
                >
                  <small style={{ color: "var(--gold)" }}>{s.date}</small>
                  <strong
                    className="serif"
                    style={{ display: "block", fontSize: 22, marginTop: 6 }}
                  >
                    {s.title}
                  </strong>
                </button>
              ))}
            </div>
            <article
              style={{ borderTop: "1px solid var(--gold)", paddingTop: 24 }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  gap: 12,
                }}
              >
                <div>
                  <div className="eyebrow">{speeches[speechIndex].topic}</div>
                  <h3
                    className="serif"
                    style={{
                      fontSize: "clamp(34px,5vw,56px)",
                      margin: "12px 0",
                    }}
                  >
                    {speeches[speechIndex].title}
                  </h3>
                </div>
              </div>
              <blockquote
                lang="en"
                style={{
                  fontSize: "clamp(20px,3vw,28px)",
                  lineHeight: 1.7,
                  borderInlineStart: "2px solid var(--gold)",
                  paddingInlineStart: 24,
                  margin: "24px 0",
                }}
              >
                {speeches[speechIndex].excerpt}
              </blockquote>
              <p className="small-note">No verified Urdu translation is provided for this excerpt.</p>
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                {/* <button
                  className="arrow-button"
                  style={{
                    width: "auto",
                    padding: "0 14px",
                    display: "flex",
                    alignItems: "center",
                    gap: 8,
                  }}
                  onClick={() => copyText(speeches[speechIndex].excerpt)}
                >
                  <Copy size={15} />
                  Copy excerpt
                </button> */}
                <a
                  className="source-link"
                  href={speeches[speechIndex].source}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    height: 44,
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 8,
                  }}
                >
                  Open official source <ExternalLink size={15} />
                </a>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section
        id="quotes"
        className="section scroll-section"
        style={{ background: "var(--surface)" }}
      >
        <div className="container-wide">
          <Reveal>
            <div className="eyebrow">Words in context</div>
            <h2 className="serif section-title">Inspirational Quotations</h2>
          </Reveal>
          <div
            className="quote-filter-tabs"
            style={{
              display: "flex",
              gap: 8,
              overflowX: "auto",
              margin: "28px 0",
            }}
          >
            {[
              "All",
              "Unity",
              "Faith",
              "Education",
              "Leadership",
              "Justice",
              "Progress",
              "Nation Building",
            ].map((c) => (
              <button
                key={c}
                onClick={() => setQuoteCategory(c)}
                className={`filter-button my-1 ${quoteCategory === c ? "active" : ""}`}
              >
                {c}
              </button>
            ))}
          </div>
          <div
            className="quote-grid"
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(2,1fr)",
              gap: 16,
            }}
          >
            {visibleQuotes.map((q) => (
              <article
                key={q.text}
                style={{
                  border: "1px solid var(--line)",
                  background: "var(--surface-strong)",
                  padding: "30px",
                  minHeight: 260,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <div>
                  <span className="eyebrow">{q.category}</span>
                  <blockquote
                    className="serif"
                    style={{
                      fontSize: "clamp(26px,3vw,38px)",
                      lineHeight: 1.25,
                      margin: "24px 0",
                    }}
                  >
                    “{q.text}”
                  </blockquote>
                  <p style={{ color: "var(--muted)", margin: "0 0 20px" }}>
                    — {q.author}
                  </p>
                </div>
                <div>
                  <small style={{ color: "var(--muted)" }}>
                    {q.date} · {q.occasion} · {q.source}
                  </small>
                  <a
                    href={q.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="source-link"
                    style={{ display: "inline-block", marginInlineStart: 10 }}
                  >
                    Source
                  </a>
                  <div style={{ display: "flex", gap: 8, marginTop: 16 }}>
                    <button
                      className="arrow-button"
                      onClick={() => copyText(q.text)}
                      aria-label="Copy quotation"
                    >
                      <Copy size={16} />
                    </button>
                    <button
                      className="arrow-button"
                      onClick={() => shareText(q.text)}
                      aria-label="Share quotation"
                    >
                      <Share2 size={16} />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="vision" className="section scroll-section">
        <div className="container-wide">
          <Reveal>
            <div className="eyebrow">His vision. Our responsibility.</div>
            <h2 className="serif section-title">A Nation Built by Principle</h2>
          </Reveal>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3,1fr)",
              gap: 16,
              marginTop: 38,
            }}
          >
            {[
              [
                "Unity",
                "Political and civic cooperation grounded in constitutional responsibility.",
              ],
              [
                "Faith",
                "Personal belief distinct from public citizenship and equal standing.",
              ],
              ["Discipline", "Preparation, order, and selfless public duty."],
              [
                "Education",
                "Scientific and technical learning essential to national progress.",
              ],
              [
                "Constitutional governance",
                "Law, representative institutions, and accountable public administration.",
              ],
              [
                "National responsibility",
                "Citizenship, justice, economic competence, and service to Pakistan.",
              ],
            ].map(([title, text], i) => (
              <Reveal key={title} delay={(i % 3) * 0.05}>
                <article
                  style={{
                    minHeight: 220,
                    border: "1px solid var(--line)",
                    padding: "24px",
                    background:
                      i === 1 ? "var(--surface)" : "var(--surface-strong)",
                  }}
                >
                  <span className="eyebrow">0{i + 1}</span>
                  <h3
                    className="serif"
                    style={{ fontSize: 32, margin: "30px 0 12px" }}
                  >
                    {title}
                  </h3>
                  <p style={{ color: "var(--muted)", lineHeight: 1.7 }}>
                    {text}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section
        id="gallery"
        className="section scroll-section"
        style={{ background: "var(--surface)" }}
      >
        <div className="container-wide">
          <div className="gallery-story">
            <div className="gallery-story-heading">
              <Reveal>
                <div className="eyebrow">Historical archive</div>
                <h2 className="serif section-title">Photographs & Places</h2>
                <p className="lead">
                  Through the lens of history, discover the people, places, and
                  moments that shaped a nation.
                </p>
              </Reveal>
              <div
                className="gallery-filter-tabs"
                style={{
                  display: "flex",
                  gap: 8,
                  overflowX: "auto",
                  margin: "14px 0 12px",
                }}
              >
                {galleryCategories.map((c) => (
                  <button
                    key={c}
                    onClick={() => setGalleryCategory(c)}
                    className={`filter-button my-1 ${galleryCategory === c ? "active" : ""}`}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>
            <div className="gallery-scene">
              <div className="cinematic-gallery-viewport">
                <div className="cinematic-gallery-track">
                  {galleryItems.map((item, i) => (
                    <button
                      key={item.id}
                      className="gallery-card"
                      onClick={(event) => { lightboxTrigger.current = event.currentTarget; setLightbox(i); }}
                    >
                      <div
                        className="image-card"
                        style={{ position: "relative" }}
                      >
                        <Image
                          src={item.image}
                          alt={item.title}
                          fill
                          sizes="(max-width: 760px) 78vw, 340px"
                          style={{ objectFit: "cover" }}
                        />
                        <div
                          style={{
                            position: "absolute",
                            inset: 0,
                            background:
                              "linear-gradient(0deg,rgba(18,28,33,.88),transparent 65%)",
                          }}
                        />
                        <div
                          style={{
                            position: "absolute",
                            left: 18,
                            right: 18,
                            bottom: 16,
                            color: "#f3eadc",
                          }}
                        >
                          <small style={{ color: "#edc49a" }}>
                            {item.category}
                          </small>
                          <strong
                            className="serif"
                            style={{
                              display: "block",
                              fontSize: 24,
                              lineHeight: 1.1,
                              margin: "6px 0",
                            }}
                          >
                            {item.title}
                          </strong>
                          <small>{item.date}</small>
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="places" className="section scroll-section">
        <div className="container-wide">
          <Reveal>
            <div className="eyebrow">Historical places</div>
            <h2 className="serif section-title">The National Memory</h2>
          </Reveal>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 16,
              marginTop: 38,
            }}
          >
            {[
              [
                "Wazir Mansion",
                "Karachi",
                "Associated with Jinnah's birth and childhood.",
                "/images/wazir-mansion.webp",
                "https://www.google.com/maps/search/?api=1&query=Wazir+Mansion+Karachi",
              ],
              [
                "Mazar-e-Quaid",
                "Karachi",
                "Jinnah's national mausoleum and a central place of remembrance.",
                "/images/mazar-e-quaid.webp",
                "https://www.google.com/maps/search/?api=1&query=Mazar-e-Quaid+Karachi",
              ],
            ].map(([title, place, text, image, map]) => (
              <Reveal key={title}>
                <article className="image-card">
                  <div style={{ position: "relative", aspectRatio: "16/10" }}>
                    <Image
                      src={image}
                      alt={title}
                      fill
                      sizes="50vw"
                      style={{ objectFit: "cover" }}
                    />
                  </div>
                  <div style={{ padding: 24 }}>
                    <small style={{ color: "var(--gold)" }}>{place}</small>
                    <h3
                      className="serif"
                      style={{ fontSize: 38, margin: "8px 0" }}
                    >
                      {title}
                    </h3>
                    <p style={{ color: "var(--muted)", lineHeight: 1.7 }}>
                      {text}
                    </p>
                    <a
                      href={map}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="source-link"
                    >
                      Open actual location
                    </a>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section
        id="archives"
        className="section scroll-section"
        style={{ background: "var(--surface)" }}
      >
        <div className="container-wide">
          <div className="eyebrow">Primary & institutional sources</div>
          <h2 className="serif section-title">Historical Documents</h2>
          {[
            [
              "Address to the Constituent Assembly",
              "11 August 1947",
              "National Assembly of Pakistan",
              "https://na.gov.pk/en/content.php?id=74",
            ],
            [
              "Quaid-i-Azam Papers",
              "Collection",
              "National Archives of Pakistan",
              "https://www.archives.gov.pk/MajorCollections.php",
            ],
            [
              "National Archives Gallery",
              "Historical photographs",
              "National Archives of Pakistan",
              "https://www.archives.gov.pk/Gallery.php",
            ],
            [
              "Quaid-i-Azam archival biography",
              "Institutional archive",
              "Quaid-i-Azam Academy",
              "https://fromjinnahtoquaid.gov.pk/",
            ],
            [
              "Muhammad Ali Jinnah profile",
              "Official record",
              "Press Information Department",
              "https://pid.gov.pk/site/profile/1",
            ],
            [
              "Archive Collection",
              "Research materials",
              "NIHCR",
              "https://www.nihcr.edu.pk/ArchiveCollection.html",
            ],
          ].map(([title, date, institution, url], i) => (
            <article
              key={title}
              style={{
                display: "grid",
                gridTemplateColumns: "60px 1fr 220px",
                alignItems: "center",
                gap: 20,
                borderTop: "1px solid var(--line)",
                padding: "22px 0",
              }}
            >
              <span
                className="serif"
                style={{ fontSize: 28, color: "var(--gold)" }}
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              <div>
                <h3
                  className="serif"
                  style={{ fontSize: 30, margin: "0 0 6px" }}
                >
                  {title}
                </h3>
                <small style={{ color: "var(--muted)" }}>{date}</small>
              </div>
              <div>
                <small
                  style={{
                    display: "block",
                    color: "var(--muted)",
                    marginBottom: 8,
                  }}
                >
                  {institution}
                </small>
                <a
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="source-link"
                >
                  Open archive
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="family" className="section scroll-section">
        <div className="container-wide">
          <Reveal>
            <div className="eyebrow">Family & associates</div>
            <h2 className="serif section-title">The People Around Jinnah</h2>
          </Reveal>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3,1fr)",
              gap: 16,
              marginTop: 38,
            }}
          >
            {[
              [
                "Fatima Jinnah",
                "Sister",
                "Jinnah's sister and an important public figure and advocate in Pakistan's early history.",
                "/images/fatima-jinnah.jpg",
              ],
              [
                "Liaquat Ali Khan",
                "Close associate",
                "Jinnah's principal political lieutenant and Pakistan's first prime minister.",
                "/images/liaquat-ali-khan.jpg",
              ],
              [
                "Muslim League Working Committee",
                "Political associates",
                "Committee members at the All India Muslim League's Lahore session in March 1940.",
                "/images/lahore-working-committee-1940.jpg",
              ],
            ].map(([title, role, text, image]) => (
              <article
                key={title}
                className="image-card"
                style={{ overflow: "hidden" }}
              >
                <div style={{ position: "relative", aspectRatio: "4/3" }}>
                  <Image
                    src={image}
                    alt={title}
                    fill
                    sizes="33vw"
                    style={{
                      objectFit: "cover",
                      objectPosition:
                        title === "Muslim League Working Committee"
                          ? "center"
                          : "top",
                    }}
                  />
                </div>
                <div style={{ padding: 20 }}>
                  <small style={{ color: "var(--gold)" }}>{role}</small>
                  <h3
                    className="serif"
                    style={{ fontSize: 28, margin: "8px 0" }}
                  >
                    {title}
                  </h3>
                  <p style={{ color: "var(--muted)", lineHeight: 1.7 }}>
                    {text}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        id="legacy"
        className="section scroll-section"
        style={{ background: "var(--surface)" }}
      >
        <div className="container-wide">
          <Reveal>
            <div className="eyebrow">Enduring legacy</div>
            <h2 className="serif section-title">
              The Constitutional, Educational & National Inheritance
            </h2>
          </Reveal>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3,1fr)",
              gap: 16,
              marginTop: 38,
            }}
          >
            {[
              "Constitutional legacy",
              "Educational legacy",
              "National institutions",
            ].map((title, i) => (
              <article
                key={title}
                style={{
                  borderTop: "1px solid var(--gold)",
                  padding: "24px 16px",
                }}
              >
                <span className="eyebrow">0{i + 1}</span>
                <h3
                  className="serif"
                  style={{ fontSize: 32, margin: "18px 0" }}
                >
                  {title}
                </h3>
                <p style={{ color: "var(--muted)", lineHeight: 1.75 }}>
                  {
                    [
                      "Jinnah's public career remains inseparable from representative government, constitutional argument, and equal citizenship.",
                      "His repeated emphasis on education and technical competence continues to shape Pakistan's educational responsibility.",
                      "The Governor-Generalship, Constituent Assembly, and early public institutions form a central part of state-building memory.",
                    ][i]
                  }
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        id="closing"
        className="closing-cinematic"
        style={{
          minHeight: "92vh",
          position: "relative",
          display: "grid",
          placeItems: "center",
          overflow: "hidden",
          background: "var(--surface-strong)",
        }}
      >
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            inset: 0,
            background:
              "radial-gradient(circle at 50% 48%,rgba(161,84,55,.12),transparent 26%),linear-gradient(135deg,var(--surface),var(--bg))",
          }}
        />
        <div
          className="closing-portrait"
          style={{
            position: "absolute",
            right: "2%",
            bottom: 0,
            width: "min(42vw,580px)",
            height: "84%",
            opacity: 0.36,
          }}
        >
          <Image
            src="/images/jinnah-1945.png"
            alt="Muhammad Ali Jinnah in historical portrait"
            fill
            sizes="(max-width: 760px) 42vw, 580px"
          />
        </div>
        <div
          className="container-narrow"
          style={{ position: "relative", zIndex: 2, textAlign: "center" }}
        >
          <div className="eyebrow">Muhammad Ali Jinnah · 1876—1948</div>
          <h2
            className="serif"
            style={{
              fontSize: "clamp(54px,8vw,112px)",
              lineHeight: 0.92,
              margin: "24px auto",
              letterSpacing: "-.04em",
            }}
          >
            An Enduring Legacy
          </h2>
          <blockquote
            className="serif"
            style={{
              maxWidth: 720,
              margin: "24px auto",
              fontSize: "clamp(24px,3vw,38px)",
              lineHeight: 1.35,
            }}
          >
            &quot;You are free; you are free to go to your temples, you are free
            to go to your mosques or to any other place of worship.&quot;
          </blockquote>
          <a
            href="#legacy"
            className="source-link"
            style={{ display: "inline-block", marginTop: 12 }}
          >
            Read the historical context
          </a>
        </div>
      </section>

      <section
        id="sources"
        className="section scroll-section"
        style={{ background: "var(--surface)" }}
      >
        <div className="container-wide">
          <div className="eyebrow">Source directory</div>
          <h2 className="serif section-title">Authoritative Institutions</h2>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(2,1fr)",
              gap: 12,
              marginTop: 38,
            }}
          >
            {[
              ["Quaid-i-Azam Academy", "https://fromjinnahtoquaid.gov.pk/"],
              [
                "Government of Pakistan — PID",
                "https://pid.gov.pk/site/profile/1",
              ],
              [
                "National Assembly — 11 August Address",
                "https://na.gov.pk/en/content.php?id=74",
              ],
              ["National Archives of Pakistan", "https://www.archives.gov.pk/"],
              [
                "National Institute of Historical and Cultural Research",
                "https://www.nihcr.edu.pk/",
              ],
              [
                "Quaid-i-Azam Foundation",
                "https://www.quaidiazamfoundation.org/",
              ],
            ].map(([name, url]) => (
              <a
                key={name}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  border: "1px solid var(--line)",
                  padding: "20px",
                  background: "var(--surface-strong)",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <strong>{name}</strong>
                <ExternalLink size={16} style={{ color: "var(--gold)" }} />
              </a>
            ))}
          </div>
        </div>
      </section>

      {lightbox !== null && (
        <div
          className="lightbox-dialog"
          role="dialog"
          aria-modal="true"
          aria-label="Gallery lightbox"
          onClick={(event) => {
            if (event.target === event.currentTarget) closeLightbox();
          }}
          style={{
            position: "fixed",
            zIndex: 150,
            inset: 0,
            background: "rgba(10,14,17,.95)",
            display: "grid",
            gridTemplateColumns: "64px 1fr 64px",
            alignItems: "center",
            padding: 20,
          }}
        >
          <button
            className="lightbox-control lightbox-previous"
            onClick={() =>
              setLightbox(
                (lightbox - 1 + galleryItems.length) % galleryItems.length,
              )
            }
            aria-label="Previous image"
          >
            <ChevronLeft size={28} />
          </button>
          <div
            className="lightbox-content"
            style={{
              width: "min(960px,100%)",
              margin: "0 auto",
              maxHeight: "calc(100vh - 40px)",
              overflowY: "auto",
            }}
          >
            <button
              className="lightbox-close"
              onClick={closeLightbox}
              aria-label="Close lightbox"
            >
              <X size={28} />
            </button>
            <div
              className="lightbox-image"
              style={{ position: "relative", height: "min(62vh,620px)" }}
            >
              <Image
                src={galleryItems[lightbox].image}
                alt={galleryItems[lightbox].title}
                fill
                sizes="90vw"
                style={{ objectFit: "contain" }}
              />
            </div>
            <div
              className="lightbox-information"
              style={{
                background: "var(--surface)",
                color: "var(--ink)",
                padding: 20,
              }}
            >
              <h3 className="serif" style={{ fontSize: 34, margin: "0 0 8px" }}>
                {galleryItems[lightbox].title}
              </h3>
              <p style={{ color: "var(--muted)" }}>
                {galleryItems[lightbox].description}
              </p>
              <small>
                {galleryItems[lightbox].photographer} ·{" "}
                {galleryItems[lightbox].license}
              </small>
              <a
                href={galleryItems[lightbox].source}
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: "var(--gold)", marginInlineStart: 12 }}
              >
                Original source
              </a>
            </div>
          </div>
          <button
            className="lightbox-control lightbox-next"
            onClick={() => setLightbox((lightbox + 1) % galleryItems.length)}
            aria-label="Next image"
          >
            <ChevronRight size={28} />
          </button>
        </div>
      )}

      <style>{`
   .section-title{font-size:clamp(44px,6vw,78px);line-height:1;letter-spacing:-.04em;margin:16px 0 24px}
   .lead{font-size:clamp(17px,2vw,21px);line-height:1.75;color:var(--muted)}
   .date-mark{border-top:1px solid var(--gold);padding-top:12}.date-mark small{display:block;color:var(--muted)}.date-mark strong{display:block;font-size:20;margin-top:4}
   .filter-button{height:40;padding:0 14px;border:1px solid var(--line);border-radius:20px;background:var(--surface-strong);color:var(--muted);white-space:nowrap}.filter-button.active{background:var(--gold);border-color:var(--gold);color:var(--surface-strong);font-weight:800}
   .arrow-button{width:44;height:44;border:1px solid var(--line);border-radius:50%;background:var(--surface);color:var(--ink);display:grid;place-items:center}.arrow-button:disabled{opacity:.35}
   .lightbox-control{width:56px;height:56px;border:1px solid rgba(237,196,154,.35);border-radius:50%;background:rgba(27,42,49,.78);color:#f3eadc;display:grid;place-items:center;justify-self:center}.lightbox-close{position:absolute;z-index:2;right:20px;top:20px;width:56px;height:56px;border:1px solid rgba(237,196,154,.35);border-radius:50%;background:#1b2a31;color:#f3eadc;display:grid;place-items:center}
   @media(max-width:760px){.intro-grid,.timeline-grid,.biography-grid{grid-template-columns:1fr!important}.movement-row{grid-template-columns:1fr!important}.movement-row .image-card{order:-1}.biography-grid{grid-template-columns:1fr!important}#speeches .container-wide>div{grid-template-columns:1fr!important}.quote-grid{grid-template-columns:1fr!important}#vision .container-wide>div:last-child,#family .container-wide>div:last-child,#legacy .container-wide>div:last-child,#sources .container-wide>div:last-child{grid-template-columns:1fr!important}#places .container-wide>div:last-child{grid-template-columns:1fr!important}#archives article{grid-template-columns:50px 1fr!important}#archives article>div:last-child{grid-column:2}}
  `}</style>
    </div>
  );
}
