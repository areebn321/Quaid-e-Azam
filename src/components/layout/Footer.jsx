"use client";

import { ArrowUp, ArrowUpRight } from "lucide-react";

const exploreLinks = [
  ["Biography", "biography"],
  ["Timeline", "timeline"],
  ["Pakistan Movement", "movement"],
  ["Speeches", "speeches"],
];

const archiveLinks = [
  ["Photographs", "gallery"],
  ["Historical places", "places"],
  ["Documents", "archives"],
  ["Vision & legacy", "legacy"],
];

const sourceLinks = [
  ["Quaid-i-Azam Academy", "https://fromjinnahtoquaid.gov.pk/"],
  ["Government of Pakistan", "https://pid.gov.pk/site/profile/1"],
  ["National Assembly", "https://na.gov.pk/en/content.php?id=74"],
];

export default function Footer() {
  const navigate = (id) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <footer id="footer" className="museum-texture site-footer">
      <div className="container-wide">
        <div className="footer-main">
          <div className="footer-brand">
            <a
              className="footer-brand-lockup"
              href="#home"
              onClick={(event) => {
                event.preventDefault();
                navigate("home");
              }}
            >
              <span className="footer-monogram" aria-hidden="true">
                J
              </span>
              <span className="footer-brand-name">Jinnah Legacy</span>
            </a>
            <p>
              A digital archive dedicated to the life, vision, and enduring
              legacy of Quaid-e-Azam Muhammad Ali Jinnah.
            </p>
            <span className="footer-motto">One nation. One vision.</span>
          </div>

          <nav className="footer-link-group" aria-label="Explore">
            <h2>Explore</h2>
            {exploreLinks.map(([label, id]) => (
              <a
                key={id}
                href={`#${id}`}
                onClick={(event) => {
                  event.preventDefault();
                  navigate(id);
                }}
              >
                {label}
              </a>
            ))}
          </nav>

          <nav className="footer-link-group" aria-label="Archive">
            <h2>Archive</h2>
            {archiveLinks.map(([label, id]) => (
              <a
                key={id}
                href={`#${id}`}
                onClick={(event) => {
                  event.preventDefault();
                  navigate(id);
                }}
              >
                {label}
              </a>
            ))}
          </nav>

          <div className="footer-link-group footer-sources">
            <h2>Authoritative sources</h2>
            {sourceLinks.map(([label, href]) => (
              <a
                key={href}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
              >
                {label}
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>

        <div className="footer-bottom">
          <span>Educational digital archive · Preserving history for all.</span>
          <button
            className="footer-top-button"
            onClick={() => navigate("home")}
            aria-label="Back to top"
          >
            Back to top <ArrowUp size={15} aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
