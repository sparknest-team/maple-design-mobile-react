import { useState, type CSSProperties } from "react";
import type { RowProps } from "@maple-design/ui-react/row";

type Align = NonNullable<RowProps["align"]>;
type Justify = NonNullable<RowProps["justify"]>;

const justifies = ["start", "center", "end", "space-around", "space-between"] as const;
const aligns = ["start", "center", "end", "stretch"] as const;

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

export default function RowAlignment() {
  const [justify, setJustify] = useState<Justify>("space-between");
  const [align, setAlign] = useState<Align>("center");

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <MpRadioGroup value={justify} aria-label="Horizontal alignment" onChange={value => value && setJustify(value as Justify)}>
        {justifies.map(value => (
          <MpRadio key={value} value={value}>{value}</MpRadio>
        ))}
      </MpRadioGroup>
      <MpRadioGroup value={align} aria-label="Vertical alignment" onChange={value => value && setAlign(value as Align)}>
        {aligns.map(value => (
          <MpRadio key={value} value={value}>{value}</MpRadio>
        ))}
      </MpRadioGroup>
      <MpRow justify={justify} align={align}>
        {[1, 2, 3].map(i => (
          <MpCol key={i} span={6}>
            <div style={{ ...cellStyle, minHeight: `${36 + i * 24}px`, height: "100%" }}>{i}</div>
          </MpCol>
        ))}
      </MpRow>
    </div>
  );
}
