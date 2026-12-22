import { useState } from "react";
import type { DateRangePopupOptions } from "@maple-design/ui-react/date-range";

const popupOptions: DateRangePopupOptions = {
  placement: "top-start",
  popupTranslate: [0, -8],
  popupContainer: false,
};

export default function PopupPlacement() {
  const [open, setOpen] = useState(false);

  return (
    <MpSpace direction="column" style={{ width: "100%" }}>
      <MpButton onClick={() => setOpen((prev) => !prev)}>
        {open ? "关闭面板" : "打开面板"}
      </MpButton>
      <MpDateRange
        editMode="direct"
        open={open}
        onOpenChange={setOpen}
        popupProps={popupOptions}
        aria-label="透传配置示例"
      />
      <p role="status">顶层 open：{String(open)}；嵌套配置：向上展开并调整偏移。</p>
    </MpSpace>
  );
}
