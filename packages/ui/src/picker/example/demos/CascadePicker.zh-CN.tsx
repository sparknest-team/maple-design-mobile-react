import Message from "@maple-design/ui-react/message";
import "@maple-design/ui-react/message/style";
import type { PickerValue } from "@maple-design/ui-react/picker";

const regions = [
  {
    text: "四川省",
    children: [
      {
        text: "成都市",
        children: [{ text: "温江区" }, { text: "青羊区" }],
      },
    ],
  },
  {
    text: "江苏省",
    children: [
      {
        text: "无锡市",
        children: [{ text: "新吴区" }, { text: "滨湖区" }],
      },
    ],
  },
];

export default function CascadePicker() {
  function handleChange(values: PickerValue[], indexes: number[]) {
    Message(`选中值：${values.toString()}，索引：${indexes.toString()}`);
  }

  return <MpPicker columns={regions} cascade onChange={handleChange} />;
}
