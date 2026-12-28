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

export default function RowWrap() {
  const [wrap, setWrap] = useState(true);
  const [div, setDiv] = useState(false);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 12 }}>
        <MpSwitch value={wrap} aria-label="换行" onValueChange={value => setWrap(Boolean(value))} />
        <span>换行</span>
        <MpSwitch value={div} aria-label="普通容器" onValueChange={value => setDiv(Boolean(value))} />
        <span>普通容器</span>
      </div>
      <div style={{ overflow: "auto", padding: 8 }}>
        <MpRow wrap={wrap} div={div}>
          {[1, 2, 3].map(i => (
            <MpCol key={i} span={12}><div style={cellStyle}>{i}</div></MpCol>
          ))}
        </MpRow>
      </div>
    </div>
  );
}
