import { useId, useState } from "react";
import type { CascaderModel } from "@maple-design/ui-react/cascader";
import { presentations } from "@maple-design/ui-react/cascader/presentations";

const options = [{ value: "north", label: "北区", children: [
  { value: "depot", label: "取件仓" },
  { value: "closed", label: "暂停服务的仓库", disabled: true },
] }];
const InlineMenu = presentations.inline.component;

export default function CascaderInlineMenu() {
  const id = useId();
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState<CascaderModel>();

  return (
    <section aria-label="在自定义按钮上打开级联菜单" style={{ display: "grid", gap: 12, justifyItems: "start" }}>
      <InlineMenu controller={{ props: { autoFitPopupWidth: false }, computedOpen: open, handleOpenChange: setOpen }}
        content={<div id={id} role="dialog" aria-label="配送区域">
          <MpCascaderPanel options={options} value={value} pathMode
            onValueChange={next => { setValue(next); setOpen(false); }} />
        </div>}>
        <button type="button" aria-haspopup="dialog" aria-expanded={open} aria-controls={open ? id : undefined}>选择配送区域</button>
      </InlineMenu>
      <p>已选择 <output>{Array.isArray(value) ? value.join(" / ") : "未选择"}</output></p>
    </section>
  );
}
