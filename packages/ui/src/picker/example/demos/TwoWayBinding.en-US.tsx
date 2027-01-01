import { useState } from "react";
import Message from "@maple-design/ui-react/message";
import "@maple-design/ui-react/message/style";
import type { PickerValue } from "@maple-design/ui-react/picker";

const columns = [
  [{ text: "A" }, { text: "B" }, { text: "C" }, { text: "D" }, { text: "E" }],
  [{ text: "A" }, { text: "B" }, { text: "C" }, { text: "D" }, { text: "E" }],
  [{ text: "A" }, { text: "B" }, { text: "C" }, { text: "D" }, { text: "E" }],
];

export default function TwoWayBinding() {
  const [values, setValues] = useState<PickerValue[]>(["A", "B", "C"]);

  function handleChange(nextValues: PickerValue[], indexes: number[]) {
    setValues(nextValues);
    Message(`values: ${nextValues.toString()}, indexes: ${indexes.toString()}`);
  }

  return (
    <MpSpace direction="column" size="lg">
      <MpButton status="primary" onClick={() => setValues(["A", "B", "C"])}>
        values: {JSON.stringify(values)} Reset
      </MpButton>
      <MpPicker value={values} columns={columns} onChange={handleChange} />
    </MpSpace>
  );
}
