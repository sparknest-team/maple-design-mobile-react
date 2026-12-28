import { useState, type CSSProperties } from "react";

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

export default function GridCollapse() {
  const [collapsed, setCollapsed] = useState(true);
  const [rows, setRows] = useState(1);

  return (
    <MpSpace direction="column" size={12}>
      <MpSpace wrap align="center" size={12}>
        <MpSwitch value={collapsed} aria-label="Collapsed" onValueChange={value => setCollapsed(Boolean(value))} />
        <span>Collapsed</span>
        <MpRadioGroup value={rows} variant="enclosed" onValueChange={value => setRows(Number(value ?? 1))}>
          <MpRadio value={1}>1 row</MpRadio>
          <MpRadio value={2}>2 rows</MpRadio>
        </MpRadioGroup>
      </MpSpace>
      <MpGrid cols={4} colGap={12} rowGap={12} collapsed={collapsed} collapsedRows={rows}>
        {[1, 2, 3, 4, 5, 6, 7, 8, 9].map(item => (
          <MpGrid.Item key={item} style={cellStyle}>
            {item}
          </MpGrid.Item>
        ))}
        <MpGrid.Item suffix>
          {({ overflow }) => (
            <MpButton
              block
              variant="outline"
              aria-expanded={!collapsed}
              onClick={() => setCollapsed(value => !value)}
            >
              {overflow ? "More" : "Less"}
            </MpButton>
          )}
        </MpGrid.Item>
      </MpGrid>
    </MpSpace>
  );
}
