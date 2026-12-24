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
    text: "Sichuan",
    children: [
      {
        text: "Chengdu",
        children: [{ text: "Wenjiang" }, { text: "Qingyang" }],
      },
    ],
  },
  {
    text: "Jiangsu",
    children: [
      {
        text: "Wuxi",
        children: [{ text: "Xinwu" }, { text: "Binhu" }],
      },
    ],
  },
];
const columns4 = [
  { text: "Sichuan", children: [{ text: "Chengdu", children: [{ text: "Wenjiang" }, { text: "Qingyang" }] }] },
  { text: "Jiangsu", children: [{ text: "Wuxi", children: [{ text: "Binhu" }, { text: "Xinwu" }] }] },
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
  Message(`values: ${values.toString()}, indexes: ${indexes.toString()}`);
}

export default function FunctionCall() {
  return (
    <MpSpace direction="column" size={["3vmin", "4vmin"]}>
      <MpButton status="primary" block onClick={() => void showPicker({ columns, onChange: notify })}>
        Single column
      </MpButton>
      <MpButton status="primary" block onClick={() => void showPicker({ columns: columns2, onChange: notify })}>
        Multiple columns
      </MpButton>
      <MpButton status="primary" block onClick={() => void showPicker({ cascade: true, columns: columns3, onChange: notify })}>
        Cascading columns
      </MpButton>
      <MpButton status="primary" block onClick={() => void showPicker({ columns: regions, cascade: true, onChange: notify })}>
        Select a region
      </MpButton>
      <MpButton status="primary" block onClick={() => void showPicker({ columns: columns4, cascade: true, columnsCount: 2, onChange: notify })}>
        Visible columns
      </MpButton>
      <MpButton status="primary" block onClick={() => void showPicker({ columns: columns5, onChange: notify })}>
        Labels and values
      </MpButton>
    </MpSpace>
  );
}
