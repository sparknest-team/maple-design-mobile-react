import { useState } from "react";
import type { SelectProps } from "@maple-design/ui-react/select";
const options = Array.from(
  { length: 200 },
  (_, index) => `条目 ${index + 1}`,
);
export default function SelectThumbLifecycle() {
  const [active, setActive] = useState(true);
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState<SelectProps["value"]>("条目 101");
  const [mounted, setMounted] = useState(true);
  return (
    <div>
      <MpButton onClick={() => setOpen((previous) => !previous)}>
        {open ? "关闭菜单" : "打开菜单"}
      </MpButton>
      <MpButton onClick={() => setActive((previous) => !previous)}>
        {active ? "停用选择器" : "启用选择器"}
      </MpButton>
      <MpButton onClick={() => setMounted((previous) => !previous)}>
        {mounted ? "卸载选择器" : "挂载选择器"}
      </MpButton>
      <p>
        拖动滑块并松开，再移动指针，列表应保持当前位置。
        将指针移到菜单底部的按钮上可停用选择器。重新启用后可再次拖动。
      </p>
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
            footer={
              <MpButton onMouseEnter={() => setActive(false)}>
                移入此处停用选择器
              </MpButton>
            }
          />
        </div>
      )}
    </div>
  );
}
