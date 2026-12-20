"use client";

import { useEffect, useRef } from "react";

export default function CustomCursor() {
  const ringRef = useRef(null);
  const dotRef = useRef(null);

  useEffect(() => {
    const ring = ringRef.current;
    const dot = dotRef.current;
    if (!ring || !dot) return;

    let x = -100;
    let y = -100;
    let ringX = x;
    let ringY = y;
    let frameId;
    let visible = false;

    const updateInteractiveState = (target) => {
      const interactive = target?.closest(
        "a, button, [role='button'], [data-cursor='interactive']",
      );
      ring.classList.toggle("is-interactive", Boolean(interactive));
    };

    const animate = () => {
      ringX += (x - ringX) * 0.18;
      ringY += (y - ringY) * 0.18;
      ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
      frameId = window.requestAnimationFrame(animate);
    };

    const handleMove = (event) => {
      x = event.clientX;
      y = event.clientY;
      dot.style.transform = `translate3d(${x}px, ${y}px, 0)`;

      if (!visible) {
        visible = true;
        ring.classList.add("is-visible");
        dot.classList.add("is-visible");
      }
      updateInteractiveState(event.target);
    };

    const handleLeave = () => {
      visible = false;
      ring.classList.remove("is-visible");
      dot.classList.remove("is-visible");
    };

    const handleDown = () => ring.classList.add("is-pressed");
    const handleUp = () => ring.classList.remove("is-pressed");

    document.addEventListener("pointermove", handleMove);
    document.addEventListener("pointerleave", handleLeave);
    document.addEventListener("pointerdown", handleDown);
    document.addEventListener("pointerup", handleUp);
    frameId = window.requestAnimationFrame(animate);

    return () => {
      window.cancelAnimationFrame(frameId);
      document.removeEventListener("pointermove", handleMove);
      document.removeEventListener("pointerleave", handleLeave);
      document.removeEventListener("pointerdown", handleDown);
      document.removeEventListener("pointerup", handleUp);
    };
  }, []);

  return (
    <>
      <span ref={ringRef} className="custom-cursor" aria-hidden="true" />
      <span ref={dotRef} className="custom-cursor-dot" aria-hidden="true" />
    </>
  );
}
