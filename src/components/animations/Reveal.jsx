"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Reveal({
  children,
  delay = 0,
  y = 24,
  className = "",
  clip = true,
}) {
  const ref = useRef(null);
  useEffect(() => {
    if (
      !ref.current ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    const ctx = gsap.context(() => {
      const from = { opacity: 0, y };
      const to = { opacity: 1, y: 0 };
      if (clip) {
        from.clipPath = "inset(8% 0 8% 0)";
        to.clipPath = "inset(0% 0 0% 0)";
      }
      gsap.fromTo(ref.current, from, {
        ...to,
        duration: 0.95,
        delay,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ref.current,
          start: "top 88%",
          once: true,
        },
      });
    }, ref);
    return () => ctx.revert();
  }, [clip, delay, y]);
  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
