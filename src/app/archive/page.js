import ArchiveClient from "./ArchiveClient";
import ArchiveDirectory from "@/components/ArchiveDirectory";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Historical Archive",
  description: "Search Jinnah Legacy by name, year or subject. Browse speeches, photographs, people, places and documents or read the illustrated archive.",
  path: "/archive",
});

export default function ArchivePage() {
  return <><ArchiveDirectory /><ArchiveClient /></>;
}
