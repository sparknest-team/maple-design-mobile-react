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
      placeholder="搜索"
      recentSearches={recentSearches}
      showAction
      actionType="search"
      actionText="搜索"
      aria-label="搜索"
      onSearch={(result) => setRecentSearches(result.recentSearches)}
    />
  );
}
