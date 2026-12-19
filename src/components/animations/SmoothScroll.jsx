"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function SmoothScroll() {
  useEffect(() => {
    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let lenis = null;
    let frameId = 0;

    const updateScrollTriggers = () => ScrollTrigger.update();
    const raf = (time) => {
      if (!lenis) return;
      lenis.raf(time);
      frameId = window.requestAnimationFrame(raf);
    };
    const stop = () => {
      if (!lenis) return;
      window.cancelAnimationFrame(frameId);
      lenis.off("scroll", updateScrollTriggers);
      lenis.destroy();
      lenis = null;
    };
    const start = () => {
      if (motionPreference.matches || lenis) return;
      lenis = new Lenis({ lerp: 0.06, smoothWheel: true, wheelMultiplier: 0.9 });
      lenis.on("scroll", updateScrollTriggers);
      frameId = window.requestAnimationFrame(raf);
    };
    const updateMotionPreference = () => {
      if (motionPreference.matches) stop();
      else start();
    };

    updateMotionPreference();
    motionPreference.addEventListener("change", updateMotionPreference);
    return () => {
      motionPreference.removeEventListener("change", updateMotionPreference);
      stop();
    };
  }, []);

  return null;
}
