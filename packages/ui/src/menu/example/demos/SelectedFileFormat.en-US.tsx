import { useState } from "react";
import type { MenuValue } from "@maple-design/ui-react/menu";

const selectionOptions = [
  { label: "Edit", value: "edit" },
  { label: "Copy", value: "copy" },
  { label: "Remove", value: "delete" },
];

export default function SelectedFileFormat() {
  const [active, setActive] = useState<MenuValue>("edit");
  const [selectedLabel, setSelectedLabel] = useState("Edit");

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
        <MpButton>{selectedLabel || "Select an action"}</MpButton>
      </MpMenu>
      <span>
        Current value: {String(active || "-")}, Recently selected: {selectedLabel || "-"}
      </span>
    </MpSpace>
  );
}
