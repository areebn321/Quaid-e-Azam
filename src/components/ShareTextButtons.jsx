"use client";

import { useState } from "react";
import { Copy, Share2 } from "lucide-react";

export default function ShareTextButtons({ text, title }) {
  const [message, setMessage] = useState("");
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setMessage("Quotation copied.");
    } catch {
      setMessage("Copy is unavailable in this browser. Select the quotation text to copy it.");
    }
  };
  const share = async () => {
    try {
      if (navigator.share) await navigator.share({ title, text });
      else await navigator.clipboard.writeText(`${title}\n${text}`);
      setMessage(navigator.share ? "Share sheet opened." : "Quotation copied for sharing.");
    } catch (error) {
      if (error?.name !== "AbortError") setMessage("Sharing is unavailable. You can copy the quotation instead.");
    }
  };
  return <div className="quote-actions"><button type="button" onClick={copy}><Copy size={15} /> Copy</button><button type="button" onClick={share}><Share2 size={15} /> Share</button><span className="sr-only" role="status" aria-live="polite">{message}</span></div>;
}
