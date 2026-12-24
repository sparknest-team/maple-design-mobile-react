import { useState } from "react";
import type { SelectProps } from "@maple-design/ui-react/select";

export default function MultipleSelection() {
  const [outlineValue9, setOutlineValue9] = useState<SelectProps["value"]>([]);
  const [outlineValue10, setOutlineValue10] = useState<SelectProps["value"]>([]);
  return (
    <MpSpace direction="column" size={16}>
      <MpSelect
        value={outlineValue9}
        onValueChange={setOutlineValue9}
        clearable
        multiple
        variant="outline"
        aria-label="多选"
        placeholder="多选"
      >
        <MpOption label="吃饭" />
        <MpOption label="睡觉" />
        <MpOption label="打游戏" />
        <MpOption label="写代码" />
      </MpSelect>
      <MpSelect
        value={outlineValue10}
        onValueChange={setOutlineValue10}
        clearable
        multiple
        showTags
        variant="outline"
        aria-label="标签风格的多选"
        placeholder="标签风格的多选"
      >
        <MpOption label="吃饭" />
        <MpOption label="睡觉" />
        <MpOption label="打游戏" />
        <MpOption label="写代码" />
      </MpSelect>
    </MpSpace>
  );
}
