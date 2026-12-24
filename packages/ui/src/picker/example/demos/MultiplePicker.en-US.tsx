import Message from "@maple-design/ui-react/message";
import "@maple-design/ui-react/message/style";
import type { PickerValue } from "@maple-design/ui-react/picker";

const columns = [
  [{ text: "A" }, { text: "B" }, { text: "C" }, { text: "D" }, { text: "E" }],
  [{ text: "A" }, { text: "B" }, { text: "C" }, { text: "D" }, { text: "E" }],
  [{ text: "A" }, { text: "B" }, { text: "C" }, { text: "D" }, { text: "E" }],
];

export default function MultiplePicker() {
  function handleChange(values: PickerValue[], indexes: number[]) {
    Message(`values: ${values.toString()}, indexes: ${indexes.toString()}`);
  }

  return <MpPicker columns={columns} onChange={handleChange} />;
}
