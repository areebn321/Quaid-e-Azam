"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { Component, useCallback, useEffect, useRef, useState } from "react";
import { timeline } from "@/data/timeline";

const MuseumSceneCanvas = dynamic(() => import("./MuseumSceneCanvas"), {
  ssr: false,
});

const sceneDetails = {
  loader: {
    title: "Jinnah Legacy emblem",
    description: "An antique-gold medallion in a quiet 3D environment.",
    image: "/images/jinnah-1945.png",
  },
  hero: {
    title: "A legacy in focus",
    description:
      "A dimensional emblem and archival forms introduce the museum.",
    image: "/images/jinnah-1945.png",
  },
  biography: {
    title: "People in the story",
    description: "Historical photographic portraits in a spatial exhibition.",
    image: "/images/liaquat-ali-khan.jpg",
  },
  timeline: {
    title: "The years that shaped a nation",
    description: "A scroll-responsive 3D timeline from 1876 to 1948.",
    image: "/images/lahore-working-committee-1940.jpg",
  },
  movement: {
    title: "The Pakistan Movement",
    description: "A spatial arrangement of verified archival photographs.",
    image: "/images/lahore-working-committee-1940.jpg",
  },
  gallery: {
    title: "Photographic exhibition",
    description: "Historical photographs arranged as floating framed exhibits.",
    image: "/images/jinnah-1945.png",
  },
  places: {
    title: "Photographs of historical places",
    description: "Photographic exhibits, not architectural reconstructions.",
    image: "/images/mazar-e-quaid.webp",
  },
  legacy: {
    title: "An Enduring Legacy",
    description: "A closing medallion and archival portrait.",
    image: "/images/jinnah-1945.png",
  },
};

let webglSupport;

function supportsWebGL() {
  if (webglSupport !== undefined) return webglSupport;
  try {
    const canvas = document.createElement("canvas");
    const context = canvas.getContext("webgl2") || canvas.getContext("webgl");
    webglSupport = Boolean(context);
    context?.getExtension("WEBGL_lose_context")?.loseContext();
  } catch (error) {
    console.error(
      "Unable to check WebGL support; using the static exhibit.",
      error,
    );
    webglSupport = false;
  }
  return webglSupport;
}

function SceneFallback({ scene, detail, isStatic = false }) {
  return (
    <div
      className={`museum-scene-fallback${isStatic ? " is-static" : ""}`}
      aria-hidden="true"
    >
      <Image
        src={detail.image}
        alt=""
        fill
        sizes="(max-width: 760px) 100vw, 1180px"
        style={{ objectFit: "cover" }}
      />
      <span className="museum-scene-fallback-wash" />
      <span className="museum-scene-fallback-mark">
        {scene === "timeline" ? (
          "1876 — 1948"
        ) : (
          <Image
            src="/images/jinnah-portrait-medallion.png"
            alt=""
            width={148}
            height={148}
            className="museum-scene-avatar"
          />
        )}
      </span>
    </div>
  );
}

class SceneErrorBoundary extends Component {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error) {
    console.error("3D museum scene failed; using its static exhibit.", error);
  }

  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

function SceneSlot({ scene, decorative = false, onProgress }) {
  const [inView, setInView] = useState(
    () => typeof IntersectionObserver === "undefined",
  );
  const [webglAvailable, setWebglAvailable] = useState(null);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [sceneReady, setSceneReady] = useState(false);
  const frameRef = useRef(null);
  const detail = sceneDetails[scene];
  const markSceneReady = useCallback(() => setSceneReady(true), []);

  useEffect(() => {
    const node = frameRef.current;
    if (!node) return undefined;
    const observer =
      typeof IntersectionObserver !== "undefined"
        ? new IntersectionObserver(
            ([entry]) => setInView(entry.isIntersecting),
            { rootMargin: "450px 0px", threshold: 0 },
          )
        : null;
    observer?.observe(node);

    const motionPreference = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );
    const updateMotion = () => setReducedMotion(motionPreference.matches);
    updateMotion();
    motionPreference.addEventListener?.("change", updateMotion);

    setWebglAvailable(supportsWebGL());

    return () => {
      observer?.disconnect();
      motionPreference.removeEventListener?.("change", updateMotion);
    };
  }, []);

  if (!detail) return null;

  const useStatic = webglAvailable === false || reducedMotion;
  const fallback = (
    <SceneFallback scene={scene} detail={detail} isStatic={useStatic} />
  );

  return (
    <figure
      ref={frameRef}
      className={`museum-scene museum-scene-${scene}${decorative ? " is-decorative" : ""}${webglAvailable && !reducedMotion && inView && sceneReady ? " has-webgl" : ""}`}
      aria-label={detail.title}
      aria-hidden={decorative || undefined}
    >
      {fallback}
      {webglAvailable && !reducedMotion && inView && (
        <SceneErrorBoundary
          fallback={<SceneFallback scene={scene} detail={detail} isStatic />}
        >
          <MuseumSceneCanvas
            scene={scene}
            active={inView}
            reducedMotion={reducedMotion}
            onProgress={onProgress}
            onReady={markSceneReady}
          />
        </SceneErrorBoundary>
      )}
      {!decorative && (
        <figcaption className="museum-scene-caption">
          {detail.description}
        </figcaption>
      )}
    </figure>
  );
}

export function LoaderScene3D() {
  return <SceneSlot scene="loader" decorative />;
}

export function HeroScene3D() {
  return <SceneSlot scene="hero" decorative />;
}

export function BiographyScene3D() {
  return <SceneSlot scene="biography" />;
}

export function TimelineScene3D() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeIndexRef = useRef(0);
  const progressRef = useRef(null);
  const updateProgress = useCallback((progress) => {
    const index = Math.round(progress * (timeline.length - 1));
    if (index !== activeIndexRef.current) {
      activeIndexRef.current = index;
      setActiveIndex(index);
    }
    if (progressRef.current) {
      progressRef.current.style.transform = `scaleX(${progress})`;
    }
  }, []);
  const activeEvent = timeline[activeIndex];

  return (
    <div
      id="timeline-3d-stage"
      className="timeline-3d-stage"
      role="region"
      aria-label="Scroll-controlled three-dimensional timeline"
    >
      <SceneSlot scene="timeline" onProgress={updateProgress} />
      <div className="timeline-3d-overlay">
        <span className="timeline-3d-kicker">
          1876 — 1948 · SCROLL TO TRAVEL
        </span>
        <time className="timeline-3d-date">{activeEvent.date}</time>
        <h3 className="serif timeline-3d-title" aria-live="polite">
          {activeEvent.title}
        </h3>
        <p className="timeline-3d-description">{activeEvent.description}</p>
        <div className="timeline-3d-progress" aria-hidden="true">
          <span ref={progressRef} />
        </div>
      </div>
    </div>
  );
}

export function MovementScene3D() {
  return <SceneSlot scene="movement" />;
}

export function GalleryScene3D() {
  return <SceneSlot scene="gallery" />;
}

export function PlacesScene3D() {
  return <SceneSlot scene="places" />;
}

export function LegacyScene3D() {
  return <SceneSlot scene="legacy" decorative />;
}
