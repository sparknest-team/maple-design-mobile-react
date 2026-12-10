import { useRef, useState } from "react";
import type { SearchInstance } from "@maple-design/ui-react/search";

export default function SwitchSearchPresentation() {
  const searchRef = useRef<SearchInstance>(null);
  const [submitted, setSubmitted] = useState("");
  const [alternate, setAlternate] = useState(false);
  const [keyword, setKeyword] = useState<string | null>("");
  const [history, setHistory] = useState(["工程 A", "设备 B"]);
  return (
    <div style={{ display: "grid", gap: 8 }}>
      <label>
        <input type="checkbox" checked={alternate} onChange={event => setAlternate(event.target.checked)} />
        使用弹层编辑
      </label>
      <button type="button" onClick={() => searchRef.current?.focus()}>聚焦资源搜索</button>
      <MpSearch ref={searchRef} value={keyword} onValueChange={setKeyword} recentSearches={history}
        editMode={alternate ? "popup" : "direct"}
        renderLabel={() => <strong>资源</strong>} showAction actionText="取消"
        onCancel={() => setSubmitted("已取消")}
        onSearch={result => { setHistory(result.recentSearches); setSubmitted(result.modelValue ?? ""); }} />
      <MpSearch value={keyword} onValueChange={setKeyword} aria-label="同一资源关键词"
        searchButton buttonText="查找"
        buttonIcon={<span aria-hidden="true">⌕</span>} buttonContent={<strong>查找</strong>}
        onSearch={result => setSubmitted(result.modelValue ?? "")} />
      <output aria-live="polite">{submitted || "—"}</output>
    </div>
  );
}
