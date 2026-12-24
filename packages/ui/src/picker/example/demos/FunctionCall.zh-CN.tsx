import regions from "@maple-design/ui-react/json/area.json";
import Message from "@maple-design/ui-react/message";
import "@maple-design/ui-react/message/style";
import { showPicker, type PickerValue } from "@maple-design/ui-react/picker";
import "@maple-design/ui-react/picker/style";

const columns = [[{ text: "A" }, { text: "B" }, { text: "C" }, { text: "D" }, { text: "E" }]];
const columns2 = [
  [{ text: "A" }, { text: "B" }, { text: "C" }, { text: "D" }, { text: "E" }],
  [{ text: "A" }, { text: "B" }, { text: "C" }, { text: "D" }, { text: "E" }],
  [{ text: "A" }, { text: "B" }, { text: "C" }, { text: "D" }, { text: "E" }],
];
const columns3 = [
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
const columns4 = [
  { text: "四川省", children: [{ text: "成都市", children: [{ text: "温江区" }, { text: "青羊区" }] }] },
  { text: "江苏省", children: [{ text: "无锡市", children: [{ text: "滨湖区" }, { text: "新吴区" }] }] },
];
const columns5 = [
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

function notify(values: PickerValue[], indexes: number[]) {
  Message(`选中值：${values.toString()}，索引：${indexes.toString()}`);
}

export default function FunctionCall() {
  return (
    <MpSpace direction="column" size={["3vmin", "4vmin"]}>
      <MpButton status="primary" block onClick={() => void showPicker({ columns, onChange: notify })}>
        单列选择
      </MpButton>
      <MpButton status="primary" block onClick={() => void showPicker({ columns: columns2, onChange: notify })}>
        多列选择
      </MpButton>
      <MpButton status="primary" block onClick={() => void showPicker({ cascade: true, columns: columns3, onChange: notify })}>
        级联选择
      </MpButton>
      <MpButton status="primary" block onClick={() => void showPicker({ columns: regions, cascade: true, onChange: notify })}>
        地区选择
      </MpButton>
      <MpButton status="primary" block onClick={() => void showPicker({ columns: columns4, cascade: true, columnsCount: 2, onChange: notify })}>
        列数量
      </MpButton>
      <MpButton status="primary" block onClick={() => void showPicker({ columns: columns5, onChange: notify })}>
        值映射
      </MpButton>
    </MpSpace>
  );
}
