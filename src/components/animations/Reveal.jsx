"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Reveal({ children, delay=0, y=24, className="" }) {
  const ref=useRef(null);
  useEffect(()=>{
    if (!ref.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx=gsap.context(()=>{
      gsap.fromTo(ref.current,{opacity:0,y,clipPath:"inset(8% 0 8% 0)"},{opacity:1,y:0,clipPath:"inset(0% 0 0% 0)",duration:.95,delay,ease:"power3.out",scrollTrigger:{trigger:ref.current,start:"top 88%",once:true}});
    },ref);
    return ()=>ctx.revert();
  },[delay,y]);
  return <div ref={ref} className={className}>{children}</div>;
}
