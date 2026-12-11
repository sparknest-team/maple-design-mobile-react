import { useState } from "react";
import type { SelectProps } from "@maple-design/ui-react/select";
const options = Array.from(
  { length: 200 },
  (_, index) => `条目 ${index + 1}`,
);
export default function SelectScrollbarLifecycle() {
  const [active, setActive] = useState(true);
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState<SelectProps["value"]>("条目 101");
  const [mounted, setMounted] = useState(true);
  return (
    <div>
      <MpButton disabled={!active || !mounted} onClick={() => setOpen(previous => !previous)}>{open ? "关闭菜单" : "打开菜单"}</MpButton>
      <MpButton disabled={!mounted} onClick={() => {
        setOpen(false);
        setActive(previous => !previous);
      }}>{active ? "停用选择器" : "激活选择器"}</MpButton>
      <MpButton onClick={() => {
        setOpen(false);
        setMounted(previous => !previous);
      }}>{mounted ? "卸载选择器" : "挂载选择器"}</MpButton>
      <p>用滚轮或拖动滑块滚动菜单。停用或卸载选择器，再激活或挂载并打开菜单。之前的滚动操作不应移动重新打开的列表。</p>
      {mounted && (
        <div hidden={!active} style={{ display: active ? "contents" : "none" }}>
          <MpSelect
            value={value}
            onValueChange={setValue}
            open={active && open}
            onOpenChange={(next) => {
              if (active) setOpen(next);
            }}
            options={options}
            style={{ width: 240 }}
            aria-label="选择条目"
            editMode="popup"
            scrollbar
          />
        </div>
      )}
    </div>
  );
}
