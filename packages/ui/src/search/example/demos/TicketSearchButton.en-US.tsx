import { useState } from "react";
import type { SearchResult } from "@maple-design/ui-react/search";

export default function TicketSearchButton() {
  const [searchButtonValue, setSearchButtonValue] = useState<string | null>("");
  const [menuHistoryValue, setMenuHistoryValue] = useState<string | null>("");
  const [menuRecentSearches, setMenuRecentSearches] = useState([
    "Device name",
    "Order number",
    "Operator",
  ]);

  function handleMenuHistorySearch(result: SearchResult) {
    setMenuRecentSearches(result.recentSearches);
  }

  return (
    <>
      <MpSearch
        value={searchButtonValue}
        onValueChange={setSearchButtonValue}
        placeholder="Search"
        showAction
        actionType="search"
        actionText="Search"
        aria-label="Search"
      />
      <MpSearch
        value={menuHistoryValue}
        onValueChange={setMenuHistoryValue}
        placeholder="Search"
        recentSearches={menuRecentSearches}
        editMode="direct"
        showAction
        actionType="search"
        actionText="Search"
        aria-label="Search with history"
        onSearch={handleMenuHistorySearch}
      />
    </>
  );
}
