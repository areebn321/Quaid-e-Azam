"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function CinematicScroll() {
  const ref = useRef(null);

  useEffect(() => {
    if (!ref.current) return;
    const mm = gsap.matchMedia();

    mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        const hero = document.querySelector("#home > section:first-of-type");
        if (hero) {
          const portrait = hero.querySelector(".hero-portrait");
          const portraitImage = portrait?.querySelector("img");
          const title = hero.querySelector(".container-wide");
          const grid = hero.querySelector(".paper-grid");
          gsap.timeline({
            scrollTrigger: {
              trigger: hero,
              start: "top top",
              end: "+=130%",
              scrub: 1,
              pin: hero,
              anticipatePin: 1,
            },
          })
            .to(portrait, { scale: 1.035, xPercent: 10, opacity: 0.82, ease: "none" }, 0)
            .to(portraitImage, { yPercent: 9, scale: 1.045, ease: "none" }, 0)
            .to(title, { yPercent: -38, opacity: 0.12, ease: "none" }, 0)
            .to(grid, { scale: 1.12, opacity: 0.35, ease: "none" }, 0);
        }

        const biography = document.getElementById("biography");
        if (biography) {
          const cards = biography.querySelectorAll(".biography-grid article");
          gsap.timeline({
            scrollTrigger: {
              trigger: biography,
              start: "top 18%",
              end: "+=90%",
              scrub: 1,
              pin: biography,
            },
          })
            .fromTo(cards, { y: 64, opacity: 0.28 }, { y: 0, opacity: 1, stagger: 0.12, ease: "none" });
        }

        const timeline = document.getElementById("timeline");
        if (timeline) {
          const grid = timeline.querySelector(".timeline-grid");
          const article = timeline.querySelector(".timeline-grid article");
          const progress = timeline.querySelector(".timeline-progress span");
          gsap.timeline({
            scrollTrigger: {
              trigger: timeline,
              start: "top 12%",
              end: "+=100%",
              scrub: 1,
            },
          })
            .fromTo(grid, { xPercent: 0 }, { xPercent: -2, ease: "none" }, 0)
            .fromTo(article, { clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0% 0 0)", ease: "none" }, 0);
          if (progress) gsap.to(progress, { scaleX: 1, ease: "none", scrollTrigger: { trigger: timeline, start: "top 12%", end: "+=100%", scrub: 1 } });
        }

        const movement = document.getElementById("movement");
        if (movement) {
          const rows = movement.querySelectorAll(".movement-row");
          gsap.timeline({
            scrollTrigger: {
              trigger: movement,
              start: "top 12%",
              end: "+=160%",
              scrub: 1,
              pin: movement,
            },
          })
            .fromTo(rows, { y: 90, opacity: 0.18 }, { y: 0, opacity: 1, stagger: 0.24, ease: "none" });
        }

        const gallery = document.getElementById("gallery");
        if (gallery) {
          const scene = gallery.querySelector(".gallery-scene");
          const track = gallery.querySelector(".cinematic-gallery-track");
          if (scene && track) {
            gsap.to(track, {
              x: () => -Math.max(0, track.scrollWidth - scene.clientWidth),
              ease: "none",
              scrollTrigger: {
                trigger: scene,
                start: "top top",
                end: () => `+=${Math.max(1, track.scrollWidth - scene.clientWidth)}`,
                scrub: 1,
                pin: scene,
                invalidateOnRefresh: true,
                anticipatePin: 1,
              },
            });
          }
        }

        document.querySelectorAll("#introduction .image-card, .movement-row .image-card, #places .image-card, #family .image-card").forEach((card) => {
          const image = card.querySelector("img");
          if (!image) return;
          gsap.fromTo(image, { yPercent: 12, scale: 1.04 }, {
            yPercent: -12,
            scale: 1.12,
            ease: "none",
            scrollTrigger: { trigger: card, start: "top bottom", end: "bottom top", scrub: 0.8 },
          });
        });

        const legacy = document.getElementById("legacy");
        if (legacy) {
          gsap.fromTo(legacy.querySelectorAll("article"), { y: 70, opacity: 0 }, {
            y: 0, opacity: 1, stagger: 0.16, ease: "none",
            scrollTrigger: { trigger: legacy, start: "top 82%", end: "bottom 35%", scrub: 1 },
          });
        }

        const closing = document.getElementById("closing");
        if (closing) {
          gsap.timeline({
            scrollTrigger: { trigger: closing, start: "top bottom", end: "bottom top", scrub: 1 },
          })
            .fromTo(closing.querySelector("h2"), { y: 80, opacity: 0.2 }, { y: 0, opacity: 1, ease: "none" }, 0)
            .fromTo(closing.querySelector("blockquote"), { y: 40, opacity: 0 }, { y: 0, opacity: 1, ease: "none" }, 0.15)
            .fromTo(closing.querySelector(".closing-portrait img"), { yPercent: 10, scale: 1.03 }, { yPercent: -8, scale: 1.12, ease: "none" }, 0)
            .to(closing.querySelector("div[style*=opacity]"), { yPercent: -10, ease: "none" }, 0);
        }
      });
      return () => ctx.revert();
    });

    mm.add("(max-width: 1023px) and (prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        document.querySelectorAll(".image-card").forEach((card) => {
          gsap.to(card.querySelector("img"), {
            yPercent: 8,
            ease: "none",
            scrollTrigger: { trigger: card, start: "top bottom", end: "bottom top", scrub: 0.5 },
          });
        });
      });
      return () => ctx.revert();
    });

    const refresh = () => requestAnimationFrame(() => ScrollTrigger.refresh());
    const galleryTrack = document.querySelector(".cinematic-gallery-track");
    const galleryObserver = galleryTrack && typeof ResizeObserver !== "undefined"
      ? new ResizeObserver(refresh)
      : null;
    galleryObserver?.observe(galleryTrack);
    window.addEventListener("load", refresh);
    document.fonts?.ready.then(refresh);

    return () => {
      window.removeEventListener("load", refresh);
      galleryObserver?.disconnect();
      mm.revert();
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  return <div ref={ref} aria-hidden="true" />;
}
