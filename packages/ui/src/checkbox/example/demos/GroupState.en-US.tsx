import { useState } from "react";
import type { CheckboxValue } from "@maple-design/ui-react/checkbox";

const options = [
  { label: "Device A", value: "a" },
  { label: "Device B", value: "b" },
];

export default function GroupState() {
  const [accepted, setAccepted] = useState<CheckboxValue[] | null>(["a"]);
  const [proposed, setProposed] = useState<CheckboxValue[] | null>([]);
  const [readOnly, setReadOnly] = useState(false);

  return (
    <MpSpace direction="column">
      <div>
        <p>Uncontrolled: defaultValue initializes only</p>
        <MpCheckbox.Group defaultValue={["a"]} options={options} />
      </div>
      <div>
        <p>Controlled: parent accepts updates {JSON.stringify(accepted)}</p>
        <MpCheckbox.Group value={accepted} onValueChange={setAccepted} options={options} readOnly={readOnly} />
        <MpButton size="sm" onClick={() => setReadOnly((prev) => !prev)}>
          {readOnly ? "Unlock" : "Read only"}
        </MpButton>
      </div>
      <div>
        <p>Parent rejects updates; proposals only {JSON.stringify(proposed)}</p>
        <MpCheckbox.Group value={[]} onValueChange={setProposed} options={options} />
      </div>
    </MpSpace>
  );
}
