import { useState } from "react";

export default function SelectOpenTarget() {
  const [target, setTarget] = useState<"field" | "icon">("icon");
  const [editable, setEditable] = useState(true);
  const [value, setValue] = useState("a");
  return (
    <MpSpace direction="column" align="stretch">
      <MpRadioGroup
        value={target}
        onValueChange={(next) => setTarget(next === "field" ? "field" : "icon")}
        options={[
          { label: "Whole field", value: "field" },
          { label: "Icon only", value: "icon" },
        ]}
      />
      <label>
        <MpSwitch
          value={editable}
          onValueChange={(next) => setEditable(next === true)}
        />{" "}
        Allow editing / Search
      </label>
      <MpFormItem layout="vertical" hideLabel>
        <MpSelect
          value={value}
          onValueChange={(next) =>
            setValue(typeof next === "string" ? next : "")
          }
          editMode="direct"
          openTriggerTarget={target}
          filterable={editable}
          options={[
            { value: "a", label: "Alpha" },
            { value: "b", label: "Beta" },
          ]}
          aria-label="Opening target example"
        />
      </MpFormItem>
      <p>
        Turn editing off to copy the existing text. In icon-only mode, editing
        keeps the panel closed.
      </p>
    </MpSpace>
  );
}
