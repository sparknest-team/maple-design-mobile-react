import { useState } from "react";

const options = [{ value: "fruit", label: "水果", children: [{ value: "apple", label: "Apple" }] }];

export default function PopupControl() {
  const [open, setOpen] = useState(false);
  return (
    <MpSpace direction="column">
      <MpButton onClick={() => setOpen(current => !current)}>{open ? "关闭面板" : "打开面板"}</MpButton>
      <MpCascader editMode="direct" options={options} open={open} onOpenChange={setOpen}
        triggerProps={{ placement: "top-start", popupOffset: 8, popupContainer: false }} aria-label="透传配置示例" />
      <p role="status">顶层 open：{String(open)}；嵌套配置：向上展开并调整偏移。</p>
    </MpSpace>
  );
}
