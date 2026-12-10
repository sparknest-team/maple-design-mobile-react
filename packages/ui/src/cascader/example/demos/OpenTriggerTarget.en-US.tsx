import { useState } from "react";
import type { CascaderModel } from "@maple-design/ui-react/cascader";

const options = [{ value: "a", label: "Alpha" }, { value: "b", label: "Beta" }];

export default function OpenTriggerTarget() {
  const [target, setTarget] = useState<"field" | "icon">("icon");
  const [editable, setEditable] = useState(true);
  const [value, setValue] = useState<CascaderModel | null | undefined>("a");
  return (
    <MpSpace direction="column">
      <MpRadioGroup value={target} onValueChange={next => setTarget(next === "field" ? "field" : "icon")}
        options={[{ label: "Whole field", value: "field" }, { label: "Icon only", value: "icon" }]} />
      <label><MpSwitch value={editable} onValueChange={next => setEditable(next === true)} /> Enable search</label>
      <MpCascader editMode="direct" openTriggerTarget={target} filterable={editable}
        options={options} value={value} onValueChange={setValue} />
      <p>Select and copy the text, then use the icon to open the menu.</p>
    </MpSpace>
  );
}
