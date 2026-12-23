"use client";

import { trackEngagement } from "@/lib/analytics";

export default function TrackedExternalLink({ href, recordId, children, ...props }) {
  return <a href={href} target="_blank" rel="noreferrer" onClick={() => trackEngagement("source_open", { recordId })} {...props}>{children}</a>;
}
