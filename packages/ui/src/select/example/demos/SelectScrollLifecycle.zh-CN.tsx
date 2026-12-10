import { useState } from "react";
import { zhCN } from "@maple-design/ui-react/locale";

const options = Array.from({ length: 120 }, (_, index) => ({ value: index + 1, label: "站点 " + (index + 1) }));

export default function SelectScrollLifecycle() {
  const [mounted, setMounted] = useState(true);
  const [open, setOpen] = useState(false);
  const [position, setPosition] = useState(0);
  const [reports, setReports] = useState(0);
  const [bottom, setBottom] = useState(0);

  function changeOpen(next: boolean) {
    setOpen(next);
    setPosition(0);
    setReports(0);
    setBottom(0);
  }

  return <MpLocaleProvider locale="zh-CN" messages={{ "zh-CN": zhCN }}>
    <div style={{ display: "grid", gap: 8, maxWidth: 400 }}>
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
        <button type="button" disabled={!mounted} onClick={() => changeOpen(!open)}>{open ? "关闭列表" : "打开列表"}</button>
        <button type="button" onClick={() => {
          changeOpen(false);
          setMounted(current => !current);
        }}>{mounted ? "卸载字段" : "挂载字段"}</button>
      </div>
      <output>{"滚动位置"} {position}px · {"滚动事件数"} {reports} · {"触底次数"} {bottom}</output>
      {mounted && <MpSelect editMode="direct" aria-label="滚动条生命周期字段" options={options} defaultValue={1}
        open={open} onOpenChange={changeOpen} scrollbar={{ type: "track" }}
        triggerProps={{ autoFitPosition: false, clickOutsideToClose: false }}
        onDropdownScroll={event => {
          if (!(event.target instanceof HTMLElement)) return;
          setPosition(Math.round(event.target.scrollTop));
          setReports(current => current + 1);
        }}
        onDropdownReachBottom={() => setBottom(current => current + 1)} />}
    </div>
  </MpLocaleProvider>;
}
