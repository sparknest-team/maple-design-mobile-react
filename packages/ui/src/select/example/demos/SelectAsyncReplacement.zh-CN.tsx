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
      <MpRadio.Group
        variant="enclosed"
        size="sm"
        aria-label="候选来源"
        value={source}
        options={[
          { label: "北区目录", value: "north" },
          { label: "南区目录", value: "south" },
          { label: "空数组", value: "empty" },
        ]}
        onValueChange={next => {
          if (next === "north" || next === "south" || next === "empty") setSource(next);
        }}
      />
      <MpSelect editMode="direct" aria-label="切换候选来源" placeholder="选择中继站"
        options={source === "north" ? north : source === "south" ? south : empty} />
      <div>
        {requests.map(request => <p key={request.name}>
          {request.name} · <RequestStatus signal={request.signal} />{" "}
          <MpButton size="xs" onClick={() => {
            request.complete();
            setRequests(current => current.filter(item => item !== request));
          }}>{"返回" + " " + request.name}</MpButton>
        </p>)}
      </div>
    </div>
  </MpLocaleProvider>;
}
