import { useState } from "react";
import type { NavMenuKey, NavMenuOption } from "@maple-design/ui-react/nav-menu";

const options: NavMenuOption[] = [
  { key: 0, label: "不限" },
  { key: "design", label: "设计" },
  { key: "disabled", label: "禁用选项", disabled: true },
];

export default function ControlledOrderFilters() {
  const [accepted, setAccepted] = useState(true);
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState<NavMenuKey | null>(null);

  return (
    <MpSpace direction="column" style={{ width: "100%" }}>
      <MpButton onClick={() => setAccepted(current => !current)}>
        {accepted ? "当前接受更新，点击拒绝" : "当前拒绝更新，点击接受"}
      </MpButton>
      <MpNavMenu aria-label="受控筛选栏">
        <MpNavMenuItem
          open={open}
          value={value}
          options={options}
          label="受控筛选"
          onOpenChange={next => {
            if (accepted) setOpen(next);
          }}
          onValueChange={next => {
            if (accepted) setValue(next);
          }}
        />
        <MpNavMenuItem label="禁用入口" disabled options={options} />
      </MpNavMenu>
      <p style={{ margin: 0 }}>
        选中：{value ?? "未选择"}；展开：{String(open)}
      </p>
    </MpSpace>
  );
}
