import { useState } from "react";
const options = ["Cedar", "Maple", "Vue"];

export default function MatchingPolicy() {
  const [allowEmpty, setAllowEmpty] = useState(false);
  const [filter, setFilter] = useState(true);
  const [value, setValue] = useState<string | null>("");
  const shouldOpen = (text: string) => allowEmpty || text.length >= 2;
  return (
    <MpSpace direction="column" size="md">
      <MpCheckbox
        checked={allowEmpty}
        onValueChange={(next) => setAllowEmpty(Boolean(next))}
      >
        允许空输入展开
      </MpCheckbox>
      <MpCheckbox
        checked={filter}
        onValueChange={(next) => setFilter(Boolean(next))}
      >
        按输入过滤候选
      </MpCheckbox>
      <MpAutoComplete
        value={value}
        onValueChange={setValue}
        options={options}
        filterOption={filter}
        shouldOpen={shouldOpen}
        placeholder="默认输入两个字符后展开"
        aria-label="默认输入两个字符后展开"
      />
      <p>展开条件不负责过滤；即使允许展开，没有匹配候选也不显示菜单。</p>
    </MpSpace>
  );
}
