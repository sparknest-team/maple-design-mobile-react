import { useState } from "react";
import type { SelectTriggerOptions } from "@maple-design/ui-react/select";
import { zhCN } from "@maple-design/ui-react/locale";

const depots = [{ value: "north", label: "北区站点" }, { value: "south", label: "南区站点" }];

export default function SelectPassthrough() {
  const [open, setOpen] = useState(false);
  const [inline, setInline] = useState(true);
  const [target, setTarget] = useState<HTMLDivElement | null>(null);
  const triggerProps: SelectTriggerOptions = {
    placement: "top-start",
    popupOffset: 8,
    popupContainer: target ?? false,
    autoFitPosition: false,
    autoFitPopupWidth: false,
    popupStyle: { width: 272 },
    clickOutsideToClose: false,
  };
  return (
    <MpLocaleProvider locale="zh-CN" messages={{ "zh-CN": zhCN }}>
      <div style={{ display: "grid", gap: 8, maxWidth: 380 }}>
        <div ref={setTarget} />
        <MpSelect editMode="direct" aria-label="下拉菜单透传配置" options={depots} open={open} onOpenChange={setOpen}
          popupContainer={inline ? false : undefined} autoFitPopupWidth triggerProps={triggerProps}
          style={{ maxWidth: 210 }} />
        <MpCheckbox checked={inline} onValueChange={next => setInline(next === true)}>
          {"挂载到字段旁"}
        </MpCheckbox>
        <MpButton size="sm" onClick={() => setOpen(previous => !previous)}>{open ? "关闭菜单" : "打开菜单"}</MpButton>
        <output>{open ? "菜单已打开" : "菜单已关闭"}</output>
      </div>
    </MpLocaleProvider>
  );
}
