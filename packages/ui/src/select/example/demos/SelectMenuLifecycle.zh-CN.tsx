import { useState } from "react";
import type { SelectProps } from "@maple-design/ui-react/select";

const options = Array.from(
  { length: 200 },
  (_, index) => `条目 ${index + 1}`,
);

export default function SelectMenuLifecycle() {
  const [active, setActive] = useState(true);
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState<SelectProps["value"]>("条目 101");
  return (
    <div>
      <MpButton onClick={() => setOpen((previous) => !previous)}>
        打开 / 关闭
      </MpButton>
      <MpButton onClick={() => setActive((previous) => !previous)}>
        激活 / 停用
      </MpButton>
      <p>
        打开菜单并用方向键移动高亮，随后关闭或停用；旧的滚动任务不会在恢复后重放。
      </p>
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
        />
      </div>
    </div>
  );
}
