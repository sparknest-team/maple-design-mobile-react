import { useState } from "react";
import type { CascaderModel } from "@maple-design/ui-react/cascader";

const options = [
  {
    label: "浙江省",
    value: "zhejiang",
    children: [
      {
        label: "杭州市",
        value: "hangzhou",
        children: [
          { label: "西湖区", value: "xihu" },
          { label: "拱墅区", value: "gongshu" },
        ],
      },
      {
        label: "宁波市",
        value: "ningbo",
      },
    ],
  },
  {
    label: "江苏省",
    value: "jiangsu",
    children: [
      { label: "南京市", value: "nanjing" },
      { label: "苏州市", value: "suzhou" },
    ],
  },
];

export default function RegionMultiple() {
  const [value, setValue] = useState<CascaderModel | null | undefined>([]);

  return (
    <MpSpace direction="column" size="lg">
      <MpCascader multiple pathMode showTags placeholder="级联多选" options={options} value={value} onValueChange={setValue} />
      <p role="status">已提交：{JSON.stringify(value)}</p>
    </MpSpace>
  );
}
