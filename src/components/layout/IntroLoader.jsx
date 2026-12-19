"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { LoaderScene3D } from "@/components/three/MuseumScenes";

const messages = [
  "Quaid-e-Azam's legacy is being prepared...",
  "Discovering the life of Quaid-e-Azam...",
  "Exploring historical milestones...",
  "Preparing the historical archive...",
];

const MINIMUM_DURATION = 3000;
const MAXIMUM_WAIT = 6000;

function markIntroSeen() {
  try {
    window.sessionStorage.setItem("jinnah-intro-shown", "1");
  } catch {
    // The overlay still works when browser storage is unavailable.
  }
}

export default function IntroLoader() {
  const [visible, setVisible] = useState(true);
  const [exiting, setExiting] = useState(false);
  const [message, setMessage] = useState(0);
  const progressRef = useRef(null);
  const percentRef = useRef(null);
  const skipButtonRef = useRef(null);
  const finishedRef = useRef(false);
  const skipRef = useRef(null);

  useEffect(() => {
    let active = true;
    let frame;
    let progressFrame;
    let exitTimer;
    let failSafeTimer;
    const previousOverflow = document.body.style.overflow;
    const siteShell = document.getElementById("site-shell");

    try {
      if (window.sessionStorage.getItem("jinnah-intro-shown") === "1") {
        document.documentElement.dataset.jinnahIntro = "seen";
        return undefined;
      }
    } catch {
      // The first-visit introduction still works without browser storage.
    }

    document.documentElement.dataset.jinnahIntro = "new";
    document.body.style.overflow = "hidden";
    if (siteShell) siteShell.inert = true;

    const finish = () => {
      if (!active || finishedRef.current) return;
      finishedRef.current = true;
      cancelAnimationFrame(progressFrame);
      window.clearTimeout(failSafeTimer);
      markIntroSeen();
      setExiting(true);
      exitTimer = window.setTimeout(
        () => {
          if (!active) return;
          document.documentElement.dataset.jinnahIntro = "seen";
          setVisible(false);
          document.body.style.overflow = previousOverflow;
          if (siteShell) siteShell.inert = false;
        },
        window.matchMedia("(prefers-reduced-motion: reduce)").matches
          ? 80
          : 650,
      );
    };
    skipRef.current = finish;

    const preparePage = async () => {
      const heroImage = document.querySelector(
        "#home img[fetchpriority='high']",
      );
      if (heroImage && !heroImage.complete) {
        await Promise.race([
          heroImage.decode().catch(() => undefined),
          new Promise((resolve) => window.setTimeout(resolve, 1200)),
        ]);
      }
      await new Promise((resolve) =>
        requestAnimationFrame(() => requestAnimationFrame(resolve)),
      );
      if (!active) return;
      skipButtonRef.current?.focus({ preventScroll: true });

      const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;
      const duration = reducedMotion ? 500 : MINIMUM_DURATION;
      let startTime;
      let lastMessage = -1;
      const animate = (time) => {
        if (!active || finishedRef.current) return;
        if (startTime === undefined) startTime = time;
        const elapsed = time - startTime;
        const amount = Math.min(100, Math.round((elapsed / duration) * 100));
        if (progressRef.current)
          progressRef.current.style.transform = `scaleX(${amount / 100})`;
        if (percentRef.current)
          percentRef.current.textContent = `${String(amount).padStart(3, "0")}%`;
        progressRef.current?.parentElement?.setAttribute(
          "aria-valuenow",
          String(amount),
        );
        const nextMessage = Math.min(
          messages.length - 1,
          Math.floor((amount / 100) * messages.length),
        );
        if (nextMessage !== lastMessage) {
          lastMessage = nextMessage;
          setMessage(nextMessage);
        }
        if (elapsed < duration) {
          progressFrame = requestAnimationFrame(animate);
        } else {
          finish();
        }
      };
      frame = requestAnimationFrame(animate);
    };

    failSafeTimer = window.setTimeout(finish, MAXIMUM_WAIT);
    preparePage();

    return () => {
      active = false;
      cancelAnimationFrame(frame);
      cancelAnimationFrame(progressFrame);
      window.clearTimeout(exitTimer);
      window.clearTimeout(failSafeTimer);
      skipRef.current = null;
      document.body.style.overflow = previousOverflow;
      if (siteShell) siteShell.inert = false;
    };
  }, []);

  if (!visible) return null;

  const skip = () => {
    skipRef.current?.();
  };

  return (
    <div
      id="jinnah-intro"
      className={`jinnah-intro${exiting ? " is-exiting" : ""}`}
      role="dialog"
      aria-modal="true"
      aria-label="Jinnah Legacy cinematic introduction"
      aria-describedby="intro-status"
    >
      {/* <LoaderScene3D /> */}
      <div className="intro-atmosphere" aria-hidden="true" />
      <button
        ref={skipButtonRef}
        className="intro-skip"
        type="button"
        onClick={skip}
      >
        Skip Intro
      </button>
      <div className="intro-composition">
        <div className="intro-brand">
          <Image
            className="intro-monogram"
            src="/images/jinnah-portrait-medallion.png"
            alt=""
            width={46}
            height={46}
          />
          <div className="intro-wordmark">
            <span className="intro-title">JINNAH LEGACY</span>
            <span className="intro-subtitle">DIGITAL HISTORICAL ARCHIVE</span>
          </div>
        </div>
        <div className="intro-portrait">
          <Image
            src="/images/jinnah-1945.png"
            alt="Historical portrait of Quaid-e-Azam Muhammad Ali Jinnah"
            fill
            priority
            sizes="(max-width: 640px) 68vw, 320px"
            style={{ objectFit: "cover", objectPosition: "center 24%" }}
          />
          <span className="intro-portrait-caption">QUAID-E-AZAM · 1945</span>
        </div>
        <p className="intro-message">Preserving the story of a nation.</p>
        <p
          key={message}
          id="intro-status"
          className="intro-status"
          aria-live="polite"
        >
          {messages[message]}
        </p>
        <div
          className="intro-progress"
          role="progressbar"
          aria-label="Introduction progress"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={0}
        >
          <span ref={progressRef} />
        </div>
        <span ref={percentRef} className="intro-percent" aria-hidden="true">
          000%
        </span>
        <p className="intro-values">
          UNITY <i /> FAITH <i /> DISCIPLINE
        </p>
      </div>
    </div>
  );
}
