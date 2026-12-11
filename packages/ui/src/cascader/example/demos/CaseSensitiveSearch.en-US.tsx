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
        <MpSwitch aria-label="Match case" value={caseSensitive} onValueChange={next => setCaseSensitive(next === true)} />
        <span>Match case</span>
      </MpSpace>
      <MpCascader filterable caseSensitive={caseSensitive} placeholder="Enter fruit, Fruit, apple or Apple"
        options={options} value={value} onValueChange={setValue} />
      <p>With case matching on, fruit does not match Fruit.</p>
    </MpSpace>
  );
}
