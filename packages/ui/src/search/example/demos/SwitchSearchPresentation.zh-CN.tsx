import { useState } from "react";
import type { SearchResult } from "@maple-design/ui-react/search";

export default function SwitchSearchPresentation() {
  const [keyword, setKeyword] = useState<string | null>("");
  const [popup, setPopup] = useState(false);
  const [history, setHistory] = useState(["项目 A", "设备 B"]);
  const [lastAction, setLastAction] = useState("尚未搜索");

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
        popup 全屏搜索（关闭后为 direct）
      </MpCheckbox>
      <MpSearch
        value={keyword}
        onValueChange={setKeyword}
        editMode={popup ? "popup" : "direct"}
        recentSearches={history}
        label="资源"
        placeholder="输入资源名称"
        clearable
        showAction
        actionText="取消"
        onCancel={() => setLastAction("已取消")}
        onSearch={recordSearch}
      />
      <MpSearch
        value={keyword}
        onValueChange={setKeyword}
        searchButton
        buttonProps={{ variant: "outline" }}
        placeholder="自定义按钮插槽"
        aria-label="自定义按钮插槽"
        buttonIcon={<span aria-hidden="true">⌕</span>}
        buttonContent="查找"
        onSearch={recordAction}
      />
      <div>最近操作：{lastAction}</div>
    </div>
  );
}
