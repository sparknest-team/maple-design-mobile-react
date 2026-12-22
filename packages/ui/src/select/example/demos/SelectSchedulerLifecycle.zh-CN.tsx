import { useState } from "react";
import { zhCN } from "@maple-design/ui-react/locale";

const locations = Array.from({ length: 200 }, (_, index) => ({ value: index + 1, label: "站点 " + (index + 1) }));

export default function SelectSchedulerLifecycle() {
  const [mounted, setMounted] = useState(true);
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState<string | number>(101);
  return (
    <MpLocaleProvider locale="zh-CN" messages={{ "zh-CN": zhCN }}>
      <div style={{ display: "grid", gap: 8, maxWidth: 380 }}>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
          <MpButton size="sm" disabled={!mounted} onClick={() => setOpen(previous => !previous)}>{open ? "关闭列表" : "打开列表"}</MpButton>
          <MpButton size="sm" onClick={() => {
            setOpen(false);
            setMounted(previous => !previous);
          }}>{mounted ? "停用字段" : "启用字段"}</MpButton>
        </div>
        {mounted && <MpSelect editMode="direct" aria-label="配送站点交互生命周期" open={open} onOpenChange={setOpen}
          options={locations} value={value} onValueChange={next => setValue(typeof next === "number" || typeof next === "string" ? next : "")}
          triggerProps={{ placement: "bottom-start", autoFitPosition: false, clickOutsideToClose: false }} />}
        <output>{"已保存站点"} {String(value)}</output>
      </div>
    </MpLocaleProvider>
  );
}
