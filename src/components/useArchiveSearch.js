import { useMemo, useRef, useState } from "react";
import { searchArchive } from "@/data/search";
import { trackEngagement } from "@/lib/analytics";

export const suggestions = ["1929", "Lahore Resolution", "Fatima Jinnah", "Wazir Mansion"];

export default function useArchiveSearch() {
  const [query, updateQuery] = useState("");
  const submitted = useRef(false);
  const results = useMemo(() => searchArchive(query), [query]);

  function setQuery(value) {
    submitted.current = false;
    updateQuery(value);
  }

  function submitSearch(event) {
    event?.preventDefault();
    if (!query.trim() || submitted.current) return;
    submitted.current = true;
    trackEngagement("search_submit", { resultCount: results.length });
    if (!results.length) trackEngagement("search_zero_result");
  }

  function selectResult(item) {
    submitSearch();
    trackEngagement("search_success", { category: item.category });
  }

  return { query, setQuery, results, submitSearch, selectResult };
}
