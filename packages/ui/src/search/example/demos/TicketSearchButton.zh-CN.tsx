import { useState } from "react";
import type { SearchResult } from "@maple-design/ui-react/search";

export default function TicketSearchButton() {
  const [searchButtonValue, setSearchButtonValue] = useState<string | null>("");
  const [menuHistoryValue, setMenuHistoryValue] = useState<string | null>("");
  const [menuRecentSearches, setMenuRecentSearches] = useState([
    "设备名称",
    "订单编号",
    "操作人",
  ]);

  function handleMenuHistorySearch(result: SearchResult) {
    setMenuRecentSearches(result.recentSearches);
  }

  return (
    <>
      <MpSearch
        value={searchButtonValue}
        onValueChange={setSearchButtonValue}
        placeholder="搜索"
        showAction
        actionType="search"
        actionText="搜索"
        aria-label="搜索"
      />
      <MpSearch
        value={menuHistoryValue}
        onValueChange={setMenuHistoryValue}
        placeholder="搜索"
        recentSearches={menuRecentSearches}
        editMode="direct"
        showAction
        actionType="search"
        actionText="搜索"
        aria-label="历史搜索"
        onSearch={handleMenuHistorySearch}
      />
    </>
  );
}
