import { useState, type CSSProperties } from "react";
import type { RowAlign, RowJustify } from "@maple-design/ui-react/row";

const cellStyle: CSSProperties = {
  boxSizing: "border-box",
  padding: 12,
  minWidth: 0,
  borderRadius: 4,
  background: "var(--mp-sys-color-action-primary)",
  color: "var(--mp-color-white)",
  textAlign: "center",
  overflowWrap: "anywhere",
};

export default function RowLayout() {
  const [align, setAlign] = useState<RowAlign>("start");
  const [justify, setJustify] = useState<RowJustify>("start");

  return (
    <MpSpace direction="column" size={16}>
      <MpForm layout="vertical">
        <MpFormItem layout="vertical" size="sm" label="align">
          <MpRadioGroup
            value={align}
            aria-label="align"
            variant="enclosed"
            size="sm"
            options={[
              { label: "start", value: "start" },
              { label: "center", value: "center" },
              { label: "end", value: "end" },
              { label: "stretch", value: "stretch" },
            ]}
            onValueChange={value => value && setAlign(value as RowAlign)}
          />
        </MpFormItem>
        <MpFormItem layout="vertical" size="sm" label="justify">
          <MpRadioGroup
            value={justify}
            aria-label="justify"
            variant="enclosed"
            size="sm"
            options={[
              { label: "start", value: "start" },
              { label: "center", value: "center" },
              { label: "end", value: "end" },
              { label: "space-around", value: "space-around" },
              { label: "space-between", value: "space-between" },
            ]}
            onValueChange={value => value && setJustify(value as RowJustify)}
          />
        </MpFormItem>
      </MpForm>
      <MpRow gutter={12} align={align} justify={justify}>
        {[1, 2, 3].map(i => (
          <MpCol key={i} span={8}><div style={cellStyle}>8</div></MpCol>
        ))}
      </MpRow>
    </MpSpace>
  );
}
