"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Menu, Search, X, ArrowUp } from "lucide-react";
import ThemeToggle from "./ThemeToggle";
import SearchOverlay from "./SearchOverlay";
import { useLanguage } from "./LanguageProvider";

const links = [
  ["Home", "home"],
  ["Introduction", "introduction"],
  ["Biography", "biography"],
  ["Timeline", "timeline"],
  ["Movement", "movement"],
  ["Speeches", "speeches"],
  ["Quotes", "quotes"],
  ["Vision", "vision"],
  ["Gallery", "gallery"],
  ["Historical Places", "places"],
  ["Documents", "archives"],
  ["Family & Associates", "family"],
  ["Legacy", "legacy"],
  ["Sources", "sources"],
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState(false);
  const [search, setSearch] = useState(false);
  const [active, setActive] = useState("home");
  const closeRef = useRef(null);
  const { language, setLanguage, isUrdu } = useLanguage();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target?.id) setActive(visible.target.id);
      },
      { rootMargin: "-28% 0px -58% 0px", threshold: [0, 0.1, 0.25] },
    );
    links.forEach(([, id]) => {
      const node = document.getElementById(id);
      if (node) observer.observe(node);
    });
    const onKey = (event) => {
      if (event.key === "Escape") setMenu(false);
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setSearch(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("keydown", onKey);
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = menu ? "hidden" : "";
    if (menu) setTimeout(() => closeRef.current?.focus(), 50);
    return () => {
      document.body.style.overflow = "";
    };
  }, [menu]);

  const navigate = (id) => {
    setMenu(false);
    document
      .getElementById(id)
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
    history.replaceState(null, "", `#${id}`);
  };

  return (
    <>
      <header
        style={{
          position: "fixed",
          zIndex: 80,
          top: 0,
          left: 0,
          right: 0,
          height: 82,
          display: "flex",
          alignItems: "center",
          borderBottom:
            "1px solid " + (scrolled ? "var(--line)" : "transparent"),
          background: scrolled ? "var(--header)" : "transparent",
          backdropFilter: scrolled ? "blur(16px)" : "none",
          transition: "all .25s",
        }}
      >
        <div
          className="container-wide"
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 20,
          }}
        >
          <button
            className="header-brand focus-ring"
            onClick={() => navigate("home")}
            aria-label="Jinnah Legacy home"
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              border: 0,
              background: "transparent",
              color: "var(--ink)",
              textAlign: "left",
            }}
          >
            <span
              className="header-mark"
              style={{
                width: 38,
                height: 38,
                border: "1px solid var(--gold)",
                borderRadius: "50%",
                position: "relative",
                overflow: "hidden",
                display: "grid",
                placeItems: "center",
                boxShadow: "0 0 0 2px var(--surface-strong)",
              }}
            >
              <Image
                src="/images/jinnah-portrait-medallion.png"
                alt=""
                fill
                sizes="38px"
              />
            </span>
            <span className="header-wordmark">
              <strong
                className="serif"
                style={{
                  display: "block",
                  letterSpacing: "0.08em",
                  fontSize: 16,
                }}
              >
                JINNAH LEGACY
              </strong>
              <small
                className="header-subtitle"
                style={{
                  color: "var(--muted)",
                  fontSize: 9,
                  letterSpacing: "0.18em",
                }}
              >
                DIGITAL HISTORICAL ARCHIVE
              </small>
            </span>
          </button>
          <nav
            aria-label="Primary navigation"
            className="desktop-nav"
            style={{ display: "flex", alignItems: "center", gap: 18 }}
          >
            {links.slice(0, 8).map(([label, id]) => (
              <a
                key={id}
                href={`#${id}`}
                onClick={(e) => {
                  e.preventDefault();
                  navigate(id);
                }}
                style={{
                  fontSize: 11,
                  fontWeight: 800,
                  color: active === id ? "var(--gold)" : "var(--ink)",
                  borderBottom:
                    active === id
                      ? "1px solid var(--gold)"
                      : "1px solid transparent",
                  padding: "10px 0",
                  transition: "all .25s",
                }}
              >
                {label}
              </a>
            ))}
          </nav>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <button
              className="header-search focus-ring"
              onClick={() => setSearch(true)}
              aria-label="Search"
              style={{
                width: 40,
                height: 40,
                border: "1px solid var(--line)",
                borderRadius: "50%",
                background: "var(--surface)",
                color: "var(--ink)",
                display: "grid",
                placeItems: "center",
              }}
            >
              <Search size={17} />
            </button>
            {/* <button
              className="header-language focus-ring"
              onClick={() => setLanguage(language === "en" ? "ur" : "en")}
              aria-label="Switch language"
              style={{
                height: 40,
                padding: "0 10px",
                border: "1px solid var(--line)",
                borderRadius: 20,
                background: "var(--surface)",
                color: "var(--ink)",
                fontSize: 12,
                fontWeight: 800,
              }}
            >
              {isUrdu ? "EN" : "اردو"}
            </button> */}
            <ThemeToggle className="header-theme" />
            <button
              className="mobile-menu-btn focus-ring"
              onClick={() => setMenu(true)}
              aria-label="Open museum navigation"
              style={{
                width: 40,
                height: 40,
                border: "1px solid var(--line)",
                borderRadius: "50%",
                background: "var(--surface)",
                color: "var(--ink)",
                display: "none",
                placeItems: "center",
              }}
            >
              <Menu size={18} />
            </button>
          </div>
        </div>
      </header>

      {menu && (
        <>
          <button
            aria-label="Close navigation overlay"
            onClick={() => setMenu(false)}
            style={{
              position: "fixed",
              zIndex: 94,
              inset: 0,
              border: 0,
              background: "rgba(3,8,5,.52)",
              backdropFilter: "blur(8px)",
            }}
          />
          <aside
            role="dialog"
            aria-modal="true"
            aria-label="Museum navigation"
            style={{
              position: "fixed",
              zIndex: 95,
              top: 0,
              [isUrdu ? "left" : "right"]: 0,
              bottom: 0,
              width: "min(390px,92vw)",
              background: "var(--surface)",
              color: "var(--ink)",
              borderInlineStart: "1px solid var(--line)",
              padding: "22px",
              overflowY: "auto",
              boxShadow: "-30px 0 90px rgba(0,0,0,.22)",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: 28,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <span
                  className="header-mark"
                  style={{
                    width: 38,
                    height: 38,
                    border: "1px solid var(--gold)",
                    borderRadius: "50%",
                    position: "relative",
                    overflow: "hidden",
                    display: "grid",
                    placeItems: "center",
                  }}
                >
                  <Image
                    src="/images/jinnah-portrait-medallion.png"
                    alt=""
                    fill
                    sizes="38px"
                  />
                </span>
                <span>
                  <strong className="serif">JINNAH LEGACY</strong>
                  <small
                    style={{
                      display: "block",
                      color: "var(--muted)",
                      fontSize: 8,
                      letterSpacing: ".16em",
                    }}
                  >
                    DIGITAL HISTORICAL ARCHIVE
                  </small>
                </span>
              </div>
              <button
                ref={closeRef}
                className="focus-ring"
                onClick={() => setMenu(false)}
                aria-label="Close menu"
                style={{
                  width: 42,
                  height: 42,
                  border: "1px solid var(--line)",
                  borderRadius: "50%",
                  background: "var(--surface-strong)",
                  color: "var(--ink)",
                  display: "grid",
                  placeItems: "center",
                }}
              >
                <X />
              </button>
            </div>
            <nav
              aria-label="Museum sections"
              style={{ display: "grid", gap: 2 }}
            >
              {links.map(([label, id], i) => (
                <a
                  key={id}
                  href={`#${id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    navigate(id);
                  }}
                  style={{
                    display: "grid",
                    gridTemplateColumns: "34px 1fr",
                    alignItems: "center",
                    minHeight: 44,
                    borderBottom: "1px solid var(--line)",
                    borderInlineStart:
                      active === id
                        ? "2px solid var(--gold)"
                        : "2px solid transparent",
                    padding: "0 10px",
                    color: active === id ? "var(--gold)" : "var(--ink)",
                    background:
                      active === id ? "var(--surface-strong)" : "transparent",
                  }}
                >
                  <small style={{ color: "var(--muted)" }}>
                    {String(i + 1).padStart(2, "0")}
                  </small>
                  <span style={{ fontWeight: active === id ? 800 : 600 }}>
                    {label}
                  </span>
                </a>
              ))}
            </nav>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                marginTop: 22,
                paddingTop: 16,
                borderTop: "1px solid var(--line)",
              }}
            >
              <button
                onClick={() => {
                  setMenu(false);
                  setSearch(true);
                }}
                aria-label="Search archive"
                style={{
                  width: 40,
                  height: 40,
                  border: "1px solid var(--line)",
                  borderRadius: "50%",
                  background: "var(--surface-strong)",
                  color: "var(--ink)",
                  display: "grid",
                  placeItems: "center",
                }}
              >
                <Search size={17} />
              </button>
              <button
                onClick={() => setLanguage(language === "en" ? "ur" : "en")}
                style={{
                  height: 40,
                  padding: "0 12px",
                  border: "1px solid var(--line)",
                  borderRadius: 20,
                  background: "var(--surface-strong)",
                  color: "var(--ink)",
                }}
              >
                {isUrdu ? "English" : "اردو"}
              </button>
              <ThemeToggle />
              <button
                onClick={() => navigate("home")}
                aria-label="Back to top"
                style={{
                  width: 40,
                  height: 40,
                  border: "1px solid var(--line)",
                  borderRadius: "50%",
                  background: "var(--surface-strong)",
                  color: "var(--ink)",
                  display: "grid",
                  placeItems: "center",
                }}
              >
                <ArrowUp size={17} />
              </button>
            </div>
          </aside>
        </>
      )}
      <SearchOverlay open={search} setOpen={setSearch} />
      <style>{`@media(max-width:1180px){.desktop-nav{display:none!important}.mobile-menu-btn{display:grid!important}}`}</style>
    </>
  );
}
