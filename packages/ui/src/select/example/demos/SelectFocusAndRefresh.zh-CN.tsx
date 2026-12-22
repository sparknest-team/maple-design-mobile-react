import { useCallback, useRef, useState } from "react";
import type { SelectInstance, SelectOptionsLoader } from "@maple-design/ui-react/select";

const routes = [
  { value: "A17", label: "港口站" },
  { value: "B23", label: "码头站" },
];

export default function SelectFocusAndRefresh() {
  const field = useRef<SelectInstance>(null);
  const fail = useRef(false);
  const [popup, setPopup] = useState(true);
  const [value, setValue] = useState("A17");
  const [opens, setOpens] = useState(0);
  const [status, setStatus] = useState("");
  const load = useCallback<SelectOptionsLoader>(async query => {
    if (fail.current) {
      fail.current = false;
      throw new Error("模拟请求失败");
    }
    return routes.filter(route => (route.label + " " + route.value).toLowerCase().includes(query.toLowerCase()));
  }, []);

  async function refresh() {
    setStatus("");
    await field.current?.refresh();
  }

  return (
    <section aria-label="选择框聚焦和刷新">
      <MpSpace wrap align="center">
        <MpCheckbox checked={popup} onValueChange={next => setPopup(next === true)}>弹层编辑</MpCheckbox>
        <MpButton size="sm" onClick={() => field.current?.focus()}>聚焦字段</MpButton>
        <MpButton size="sm" onClick={() => field.current?.blur()}>移出字段焦点</MpButton>
        <MpButton size="sm" onClick={() => {fail.current = true; void refresh();}}>模拟刷新失败</MpButton>
        <MpButton size="sm" onClick={() => void refresh()}>重新加载选项</MpButton>
      </MpSpace>
      <p role="status">打开次数 {opens} · 已提交 {String(value ?? "")} {status}</p>
      <MpSelect ref={field} aria-label="运输站点" editMode={popup ? "popup" : "direct"} value={value} options={load}
        onValueChange={next => setValue(typeof next === "string" ? next : "")} onOpenChange={open => {if (open) setOpens(count => count + 1);}}
        onLoadError={() => setStatus("加载失败，可重试")}
        filterable needConfirm={popup} showExtraOptions={false}
        fallbackOption={id => ({ value: id, label: routes.find(route => route.value === id)?.label ?? String(id) })} />
    </section>
  );
}
