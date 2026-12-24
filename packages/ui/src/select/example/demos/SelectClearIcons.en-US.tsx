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
        placeholder="Clearable"
        aria-label="Clearable"
        clearable
      >
        <MpOption label="Eat" />
        <MpOption label="Sleep" />
      </MpSelect>
      <MpSelect
        value={outlineValue6}
        onValueChange={setOutlineValue6}
        variant="outline"
        placeholder="Customize the clear icon with a slot"
        aria-label="Customize the clear icon with a slot"
        clearable
        renderClearIcon={({ buttonProps: { type: _type, ...restProps } }) => (
          <MpButton {...restProps} variant="text" size="xs" icon={<MIconGithub aria-hidden="true" />} />
        )}
      >
        <MpOption label="Eat" />
        <MpOption label="Sleep" />
      </MpSelect>
    </MpSpace>
  );
}
