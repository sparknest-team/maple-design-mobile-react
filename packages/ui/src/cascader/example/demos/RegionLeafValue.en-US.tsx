import { useState } from "react";
import type { CascaderModel } from "@maple-design/ui-react/cascader";

const options = [
  {
    label: "Zhejiang",
    value: "zhejiang",
    children: [
      {
        label: "Hangzhou",
        value: "hangzhou",
        children: [
          { label: "West Lake District", value: "xihu" },
          { label: "Gongshu District", value: "gongshu" },
        ],
      },
      {
        label: "Ningbo",
        value: "ningbo",
      },
    ],
  },
  {
    label: "Jiangsu",
    value: "jiangsu",
    children: [
      { label: "Nanjing", value: "nanjing" },
      { label: "Suzhou", value: "suzhou" },
    ],
  },
];

export default function RegionLeafValue() {
  const [value, setValue] = useState<CascaderModel | null | undefined>("");

  return (
    <MpSpace direction="column" size="lg">
      <MpCascader pathMode={false} placeholder="Select a district" options={options} value={value} onValueChange={setValue} />
      <p role="status">Saved: {JSON.stringify(value)}</p>
    </MpSpace>
  );
}
