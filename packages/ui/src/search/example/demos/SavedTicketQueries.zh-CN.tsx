import { useState } from "react";

const initialHistory = ["登录失败", "重置密码"];

export default function SavedTicketQueries() {
  const [submitted, setSubmitted] = useState("");
  const [history, updateHistory] = useState(initialHistory);
  function setHistory(words: string[]) {
    updateHistory(words);
  }
  return (
    <div>
      <MpSearch label="搜索工单" recentSearches={history} maxSearchHistoryCount={3}
        clearable searchButton buttonText="查找" onSearch={result => {
          setHistory(result.recentSearches);
          setSubmitted(result.modelValue ?? "");
        }} />
      <output aria-live="polite">{submitted || "—"}</output>
    </div>
  );
}
