import { useCallback, useState, useSyncExternalStore } from "react";
import type { SelectOptionsLoader } from "@maple-design/ui-react/select";
import { zhCN } from "@maple-design/ui-react/locale";

interface Request {
  name: string;
  signal: AbortSignal;
  complete: () => void;
}

function RequestStatus({ signal }: { signal: AbortSignal }) {
  const subscribe = useCallback((notify: () => void) => {
    signal.addEventListener("abort", notify);
    return () => signal.removeEventListener("abort", notify);
  }, [signal]);
  const cancelled = useSyncExternalStore(subscribe, () => signal.aborted, () => false);
  return cancelled ? "已取消" : "等待中";
}

const empty = [] as const;

export default function SelectAsyncReplacement() {
  const [source, setSource] = useState<"north" | "south" | "empty">("north");
  const [requests, setRequests] = useState<Request[]>([]);
  const north = useCallback<SelectOptionsLoader>((_, { signal }) => new Promise(resolve => {
    setRequests(current => [...current.filter(item => item.name !== "北区目录"), { name: "北区目录", signal, complete: () => resolve([{ value: "north", label: "北区中继站" }]) }]);
  }), []);
  const south = useCallback<SelectOptionsLoader>((_, { signal }) => new Promise(resolve => {
    setRequests(current => [...current.filter(item => item.name !== "南区目录"), { name: "南区目录", signal, complete: () => resolve([{ value: "south", label: "南区中继站" }]) }]);
  }), []);

  return <MpLocaleProvider locale="zh-CN" messages={{ "zh-CN": zhCN }}>
    <div style={{ display: "grid", gap: 8, maxWidth: 420 }}>
      <label>{"候选来源"}
        <select value={source} onChange={event => {
          const next = event.currentTarget.value;
          if (next === "north" || next === "south" || next === "empty") setSource(next);
        }}>
          <option value="north">{"北区目录"}</option>
          <option value="south">{"南区目录"}</option>
          <option value="empty">{"空数组"}</option>
        </select>
      </label>
      <MpSelect editMode="direct" aria-label="切换候选来源" placeholder="选择中继站"
        options={source === "north" ? north : source === "south" ? south : empty} />
      <div>
        {requests.map(request => <p key={request.name}>
          {request.name} · <RequestStatus signal={request.signal} />{" "}
          <button type="button" onClick={() => {
            request.complete();
            setRequests(current => current.filter(item => item !== request));
          }}>{"返回" + " " + request.name}</button>
        </p>)}
      </div>
    </div>
  </MpLocaleProvider>;
}
