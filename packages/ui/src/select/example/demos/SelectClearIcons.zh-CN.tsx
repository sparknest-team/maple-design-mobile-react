import { useState } from "react";
import type { SelectProps } from "@maple-design/ui-react/select";

export default function SelectClearIcons() {
  const [outlineValue5, setOutlineValue5] = useState<SelectProps["value"]>();
  const [outlineValue6, setOutlineValue6] = useState<SelectProps["value"]>();
  return (
    <MpSpace direction="column" size={16}>
      <MpSelect
        value={outlineValue5}
        onValueChange={setOutlineValue5}
        variant="outline"
        placeholder="可清除"
        aria-label="可清除"
        clearable
      >
        <MpOption label="吃饭" />
        <MpOption label="睡觉" />
      </MpSelect>
      <MpSelect
        value={outlineValue6}
        onValueChange={setOutlineValue6}
        variant="outline"
        placeholder="使用插槽自定义清除图标"
        aria-label="使用插槽自定义清除图标"
        clearable
        renderClearIcon={({ buttonProps: { type: _type, ...restProps } }) => (
          <MpButton {...restProps} variant="text" size="xs" icon={<MIconGithub aria-hidden="true" />} />
        )}
      >
        <MpOption label="吃饭" />
        <MpOption label="睡觉" />
      </MpSelect>
    </MpSpace>
  );
}
