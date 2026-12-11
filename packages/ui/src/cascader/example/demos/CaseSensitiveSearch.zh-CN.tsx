import { useState } from "react";
import type { CascaderModel } from "@maple-design/ui-react/cascader";

const options = [
  { value: "fruit", label: "Fruit", children: [{ value: "apple", label: "Apple" }] },
];

export default function CaseSensitiveSearch() {
  const [value, setValue] = useState<CascaderModel | null>();
  const [caseSensitive, setCaseSensitive] = useState(false);

  return (
    <MpSpace direction="column">
      <MpSpace>
        <MpSwitch aria-label="区分大小写" value={caseSensitive} onValueChange={next => setCaseSensitive(next === true)} />
        <span>区分大小写</span>
      </MpSpace>
      <MpCascader filterable caseSensitive={caseSensitive} placeholder="输入 fruit、Fruit、apple 或 Apple"
        options={options} value={value} onValueChange={setValue} />
      <p>保留原有路径标签匹配。启用区分大小写后，输入 fruit 不匹配 Fruit。</p>
    </MpSpace>
  );
}
