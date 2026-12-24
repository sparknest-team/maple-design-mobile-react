import Message from "@maple-design/ui-react/message";
import "@maple-design/ui-react/message/style";
import type { PickerValue } from "@maple-design/ui-react/picker";

const columns = [
  [
    { text: "A", value: 1 },
    { text: "B", value: 2 },
    { text: "C", value: 3 },
    { text: "D", value: 4 },
  ],
  [
    { text: "A", value: 1 },
    { text: "B", value: 2 },
    { text: "C", value: 3 },
    { text: "D", value: 4 },
  ],
  [
    { text: "A", value: 1 },
    { text: "B", value: 2 },
    { text: "C", value: 3 },
    { text: "D", value: 4 },
  ],
];

export default function ValueMapping() {
  function handleChange(values: PickerValue[], indexes: number[]) {
    Message(`values: ${values.toString()}, indexes: ${indexes.toString()}`);
  }

  return <MpPicker columns={columns} onChange={handleChange} />;
}
