import { useCallback, useRef, useState } from "react";
import type { AutoCompleteInstance } from "@maple-design/ui-react/auto-complete";

const teammates = ["Alice 王小艾", "Ben 王小本"];

export default function RefreshPendingSearch() {
  const field = useRef<AutoCompleteInstance>(null);
  const [request, setRequest] = useState({query: "", count: 0});
  const search = useCallback((query: string) => {
    setRequest(previous => ({query, count: previous.count + 1}));
    return teammates.filter(teammate => teammate.toLowerCase().includes(query.toLowerCase()));
  }, []);

  return <div>
    <MpAutoComplete ref={field} editMode="direct" aria-label="搜索同事" placeholder="输入 al"
      options={search} searchDelay={3000} />
    <MpButton size="sm" onClick={() => void field.current?.refresh()}>重试搜索</MpButton>
    <p role="status">{request.query || "尚未搜索"} · 请求 {request.count} 次</p>
  </div>;
}
