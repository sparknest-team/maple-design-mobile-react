import { useState, type CSSProperties } from "react";
import type { RowProps } from "@maple-design/ui-react/row";

type Align = NonNullable<RowProps["align"]>;
type Justify = NonNullable<RowProps["justify"]>;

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
  const [align, setAlign] = useState<Align>("start");
  const [justify, setJustify] = useState<Justify>("start");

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
            onChange={value => value && setAlign(value as Align)}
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
            onChange={value => value && setJustify(value as Justify)}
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
