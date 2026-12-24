import { useState } from "react";
import type { SearchResult } from "@maple-design/ui-react/search";

export default function SwitchSearchPresentation() {
  const [keyword, setKeyword] = useState<string | null>("");
  const [popup, setPopup] = useState(false);
  const [history, setHistory] = useState(["Project A", "Device B"]);
  const [lastAction, setLastAction] = useState("No search yet");

  function recordSearch(result: SearchResult) {
    setHistory(result.recentSearches);
    setLastAction(result.modelValue ?? "");
  }
  function recordAction(result: SearchResult) {
    setLastAction(result.modelValue ?? "");
  }

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: 12,
        maxWidth: "100%",
      }}
    >
      <MpCheckbox
        checked={popup}
        onValueChange={(next) => setPopup(next === true)}
      >
        popup fullscreen search (uncheck for inline)
      </MpCheckbox>
      <MpSearch
        value={keyword}
        onValueChange={setKeyword}
        editMode={popup ? "popup" : "direct"}
        recentSearches={history}
        label="Resource"
        placeholder="Enter resource name"
        clearable
        showAction
        actionText="Cancel"
        onCancel={() => setLastAction("Cancelled")}
        onSearch={recordSearch}
      />
      <MpSearch
        value={keyword}
        onValueChange={setKeyword}
        searchButton
        buttonProps={{ variant: "outline" }}
        placeholder="Custom button slots"
        aria-label="Custom button slots"
        buttonIcon={<span aria-hidden="true">⌕</span>}
        buttonContent="Find"
        onSearch={recordAction}
      />
      <div>Last action: {lastAction}</div>
    </div>
  );
}
