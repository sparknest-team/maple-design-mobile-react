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
        aria-label="Multiple selection"
        placeholder="Multiple selection"
      >
        <MpOption label="Eat" />
        <MpOption label="Sleep" />
        <MpOption label="Game" />
        <MpOption label="Write code" />
      </MpSelect>
      <MpSelect
        value={outlineValue10}
        onValueChange={setOutlineValue10}
        clearable
        multiple
        showTags
        variant="outline"
        aria-label="Tag-style multiple selection"
        placeholder="Tag-style multiple selection"
      >
        <MpOption label="Eat" />
        <MpOption label="Sleep" />
        <MpOption label="Game" />
        <MpOption label="Write code" />
      </MpSelect>
    </MpSpace>
  );
}
