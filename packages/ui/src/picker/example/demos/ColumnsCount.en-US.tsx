import Message from "@maple-design/ui-react/message";
import "@maple-design/ui-react/message/style";
import type { PickerValue } from "@maple-design/ui-react/picker";

const regions = [
  { text: "Sichuan", children: [{ text: "Chengdu", children: [{ text: "Wenjiang" }, { text: "Qingyang" }] }] },
  { text: "Jiangsu", children: [{ text: "Wuxi", children: [{ text: "Binhu" }, { text: "Xinwu" }] }] },
];

export default function ColumnsCount() {
  function handleChange(values: PickerValue[], indexes: number[]) {
    Message(`values: ${values.toString()}, indexes: ${indexes.toString()}`);
  }

  return <MpPicker columns={regions} cascade columnsCount={2} onChange={handleChange} />;
}
