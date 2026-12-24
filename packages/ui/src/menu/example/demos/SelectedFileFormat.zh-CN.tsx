import { useState } from "react";
import type { MenuValue } from "@maple-design/ui-react/menu";

const selectionOptions = [
  { label: "编辑", value: "edit" },
  { label: "复制", value: "copy" },
  { label: "删除", value: "delete" },
];

export default function SelectedFileFormat() {
  const [active, setActive] = useState<MenuValue>("edit");
  const [selectedLabel, setSelectedLabel] = useState("编辑");

  return (
    <MpSpace direction="column">
      <MpMenu
        modelValue={active}
        onModelValueChange={setActive}
        options={selectionOptions}
        onSelect={(_value, option) => {
          setSelectedLabel(String(option.label ?? ""));
        }}
      >
        <MpButton>{selectedLabel || "请选择操作"}</MpButton>
      </MpMenu>
      <span>
        当前值：{String(active || "-")}，最近选择：{selectedLabel || "-"}
      </span>
    </MpSpace>
  );
}
