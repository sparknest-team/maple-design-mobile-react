import { useRef, useState } from "react";
import type { SearchInstance } from "@maple-design/ui-react/search";
import { enUS } from "@maple-design/ui-react/locale";

export default function SwitchSearchPresentation() {
  const searchRef = useRef<SearchInstance>(null);
  const [submitted, setSubmitted] = useState("");
  const [alternate, setAlternate] = useState(false);
  const [keyword, setKeyword] = useState<string | null>("");
  const [history, setHistory] = useState(["Project A", "Device B"]);
  return (
    <MpLocaleProvider locale="en-US" messages={{ "en-US": enUS }}>
      <div style={{ display: "grid", gap: 8 }}>
        <label>
          <input type="checkbox" checked={alternate} onChange={event => setAlternate(event.target.checked)} />
          Use popup editing
        </label>
        <button type="button" onClick={() => searchRef.current?.focus()}>Focus resource search</button>
        <MpSearch ref={searchRef} value={keyword} onValueChange={setKeyword} recentSearches={history}
          editMode={alternate ? "popup" : "direct"}
          renderLabel={() => <strong>Resource</strong>} showAction actionText="Cancel"
          onCancel={() => setSubmitted("Canceled")}
          onSearch={result => { setHistory(result.recentSearches); setSubmitted(result.modelValue ?? ""); }} />
        <MpSearch value={keyword} onValueChange={setKeyword} aria-label="Same resource keyword"
          searchButton buttonText="Find"
          buttonIcon={<span aria-hidden="true">⌕</span>} buttonContent={<strong>Find</strong>}
          onSearch={result => setSubmitted(result.modelValue ?? "")} />
        <output aria-live="polite">{submitted || "—"}</output>
      </div>
    </MpLocaleProvider>
  );
}
