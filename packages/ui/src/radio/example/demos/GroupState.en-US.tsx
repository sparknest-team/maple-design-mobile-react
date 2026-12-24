import { useState } from "react";
import type { RadioValue } from "@maple-design/ui-react/radio";

const options = [
  { label: "Device A", value: "a" },
  { label: "Device B", value: "b" },
];

export default function GroupState() {
  const [accepted, setAccepted] = useState<RadioValue | null>("a");
  const [proposed, setProposed] = useState<RadioValue | null>("");
  const [readOnly, setReadOnly] = useState(false);

  return (
    <MpSpace direction="column">
      <div>
        <p>Uncontrolled: defaultValue initializes only</p>
        <MpRadio.Group defaultValue="a" options={options} />
      </div>
      <div>
        <p>Controlled: parent accepts updates {accepted}</p>
        <MpRadio.Group value={accepted} onValueChange={setAccepted} options={options} readOnly={readOnly} />
        <MpButton size="sm" onClick={() => setReadOnly((prev) => !prev)}>
          {readOnly ? "Unlock" : "Read only"}
        </MpButton>
      </div>
      <div>
        <p>Parent rejects updates; proposals only {proposed}</p>
        <MpRadio.Group value="" onValueChange={setProposed} options={options} />
      </div>
    </MpSpace>
  );
}
