import { useState } from "react";

export default function SavedTicketQueries() {
  const [historyValue, setHistoryValue] = useState<string | null>("");
  const [recentSearches, setRecentSearches] = useState([
    "Maple",
    "Cedar",
    "InputNumber",
  ]);
  return (
    <MpSearch
      value={historyValue}
      onValueChange={setHistoryValue}
      placeholder="Search"
      recentSearches={recentSearches}
      showAction
      actionType="search"
      actionText="Search"
      aria-label="Search"
      onSearch={(result) => setRecentSearches(result.recentSearches)}
    />
  );
}
