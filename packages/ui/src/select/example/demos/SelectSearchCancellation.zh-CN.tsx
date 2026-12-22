import { useCallback, useRef, useState } from "react";
import type { SelectInstance, SelectOptionsLoader } from "@maple-design/ui-react/select";

const stops = [
  { value: "A17", label: "港口站" },
  { value: "B23", label: "码头站" },
];

export default function SelectSearchCancellation() {
  const select = useRef<SelectInstance>(null);
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState("A17");
  const [requests, setRequests] = useState<string[]>([]);
  const load = useCallback<SelectOptionsLoader>(async query => {
    setRequests(previous => [...previous, query]);
    const terms = query.toLowerCase();
    return stops.filter(stop => (stop.value + " " + stop.label).toLowerCase().includes(terms));
  }, []);

  return (
    <section aria-label="取消待发搜索">
      <p>输入 B23 后，在 1.8 秒内关闭候选，再重试上次请求。请求记录会显示实际发送的搜索词。</p>
      <MpSelect ref={select} aria-label="搜索运输站点" value={value} onValueChange={next => setValue(typeof next === "string" ? next : "")} editMode="direct" options={load} filterable searchDelay={1800} showExtraOptions={false}
        open={open} onOpenChange={setOpen} />
      <MpButton size="sm" onClick={() => setOpen(false)}>关闭候选</MpButton>{" "}
      <MpButton size="sm" onClick={() => void select.current?.refresh()}>重试上次请求</MpButton>
      <p role="status">已发请求： {requests.map(query => query || "初始列表").join(" → ")}</p>
    </section>
  );
}
