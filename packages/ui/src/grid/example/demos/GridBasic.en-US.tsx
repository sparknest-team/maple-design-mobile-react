import { useState, type CSSProperties } from "react";

const cellStyle: CSSProperties = {
  boxSizing: "border-box",
  padding: 12,
  minWidth: 0,
  borderRadius: 4,
  background: "var(--mp-color-primary)",
  color: "var(--mp-color-white)",
  textAlign: "center",
  overflowWrap: "anywhere",
};

const softCellStyle: CSSProperties = { ...cellStyle, opacity: 0.7 };

export default function GridBasic() {
  const [rtl, setRtl] = useState(false);

  return (
    <MpSpace direction="column" size={12}>
      <MpCheckbox checked={rtl} onValueChange={checked => setRtl(Boolean(checked))}>
        Right to left
      </MpCheckbox>
      <MpGrid cols={4} colGap={12} rowGap={12} dir={rtl ? "rtl" : "ltr"}>
        {[1, 2, 3, 4, 5, 6, 7, 8].map(item => (
          <MpGrid.Item key={item} style={cellStyle}>
            {item}
          </MpGrid.Item>
        ))}
      </MpGrid>
      <MpGrid cols={4} colGap={12} rowGap={12} dir={rtl ? "rtl" : "ltr"}>
        <MpGrid.Item span={2} style={cellStyle}>span 2</MpGrid.Item>
        <MpGrid.Item offset={1} style={softCellStyle}>offset 1</MpGrid.Item>
        <MpGrid.Item span={4} style={cellStyle}>span 4</MpGrid.Item>
      </MpGrid>
    </MpSpace>
  );
}
