import { useState } from "react";
import type { MenuOptionData } from "@maple-design/ui-react/menu";

const actions: MenuOptionData[] = [
  { type: "group", label: "共享", children: [{ label: "复制链接", value: "copy" }] },
  { type: "divider" },
  { label: "下载", children: [
    { label: "导出文档", value: "pdf", extra: "PDF" },
    { label: "导出数据", value: "csv", disabled: true },
  ] },
];

export default function FileActionGroups() {
  const [last, setLast] = useState("");
  return (
    <div>
      <MpMenu options={actions} submenuTrigger="click" onSelect={(_, option) => setLast(String(option.label))}>
        <MpButton>文件操作</MpButton>
      </MpMenu>
      <output aria-live="polite">{last}</output>
    </div>
  );
}
