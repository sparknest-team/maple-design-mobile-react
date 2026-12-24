import { useState } from "react";
import type { CheckboxValue } from "@maple-design/ui-react/checkbox";

const options = [
  { label: "设备 A", value: "a" },
  { label: "设备 B", value: "b" },
];

export default function GroupState() {
  const [accepted, setAccepted] = useState<CheckboxValue[] | null>(["a"]);
  const [proposed, setProposed] = useState<CheckboxValue[] | null>([]);
  const [readOnly, setReadOnly] = useState(false);

  return (
    <MpSpace direction="column">
      <div>
        <p>非受控：defaultValue 只用于初始值</p>
        <MpCheckbox.Group defaultValue={["a"]} options={options} />
      </div>
      <div>
        <p>受控：父级接受更新 {JSON.stringify(accepted)}</p>
        <MpCheckbox.Group value={accepted} onValueChange={setAccepted} options={options} readOnly={readOnly} />
        <MpButton size="sm" onClick={() => setReadOnly((prev) => !prev)}>
          {readOnly ? "解除只读" : "设为只读"}
        </MpButton>
      </div>
      <div>
        <p>父级拒绝更新：仅记录提议 {JSON.stringify(proposed)}</p>
        <MpCheckbox.Group value={[]} onValueChange={setProposed} options={options} />
      </div>
    </MpSpace>
  );
}
