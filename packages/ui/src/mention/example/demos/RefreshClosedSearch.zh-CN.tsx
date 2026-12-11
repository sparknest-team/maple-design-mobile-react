import { useCallback, useRef, useState } from "react";
import type { MentionInstance } from "@maple-design/ui-react/mention";

const teammates = ["Alice 王小艾", "Ben 王小本"];

export default function RefreshClosedSearch() {
  const field = useRef<MentionInstance>(null);
  const [request, setRequest] = useState({ query: "", count: 0 });
  const search = useCallback((query: string) => {
    setRequest(previous => ({ query, count: previous.count + 1 }));
    return teammates.filter(teammate => teammate.toLowerCase().includes(query.toLowerCase()));
  }, []);

  return (
    <MpSpace direction="column" size={12}>
      <MpMention ref={field} editMode="direct" aria-label="搜索同事" placeholder="输入 @al"
        options={search} minSearchLength={1} />
      <MpButton variant="outline" onClick={() => void field.current?.refresh()}>重试搜索</MpButton>
      <p role="status" style={{ margin: 0 }}>{request.query || "尚未搜索"} · 请求 {request.count} 次</p>
    </MpSpace>
  );
}
