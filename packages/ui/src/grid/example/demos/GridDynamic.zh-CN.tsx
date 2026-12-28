import { useRef, useState, type CSSProperties } from "react";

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

const softCellStyle: CSSProperties = { ...cellStyle, opacity: 0.7 };

export default function GridDynamic() {
  const [items, setItems] = useState([1, 2, 3, 4, 5]);
  const next = useRef(6);

  function prepend() {
    const id = next.current++;
    setItems(values => [id, ...values]);
  }

  return (
    <MpSpace direction="column" size={12}>
      <MpSpace wrap align="center" size={12}>
        <MpButton onClick={prepend}>头部插入</MpButton>
        <MpButton disabled={!items.length} onClick={() => setItems(values => values.slice(1))}>
          移除首项
        </MpButton>
        <MpButton onClick={() => setItems(values => [...values].reverse())}>反转</MpButton>
      </MpSpace>
      <MpGrid cols={3} colGap={12} rowGap={12} collapsed role="group" aria-label="动态网格">
        {items.map(item => (
          <MpGrid.Item key={item} style={cellStyle}>
            {item}
          </MpGrid.Item>
        ))}
        <MpGrid.Item suffix style={softCellStyle}>
          {({ overflow }) => (overflow ? "…" : "End")}
        </MpGrid.Item>
      </MpGrid>
    </MpSpace>
  );
}
