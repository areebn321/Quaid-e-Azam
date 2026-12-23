import ArchiveClient from "./ArchiveClient";

export const metadata = {
  title: "Full Historical Archive",
  description: "The preserved Jinnah Legacy historical archive, including biography, timeline, speeches, quotations, photographs, people, places, documents, and source links.",
  alternates: { canonical: "/archive" },
};

export default function ArchivePage() {
  return <ArchiveClient />;
}
