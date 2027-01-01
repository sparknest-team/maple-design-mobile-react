import { useState } from "react";

export default function ControlledPage() {
  const [current, setCurrent] = useState(0);
  const [proposal, setProposal] = useState(0);
  const [accept, setAccept] = useState(true);

  function update(index: number) {
    setProposal(index);
    if (accept) setCurrent(index);
  }

  return (
    <>
      <MpCheckbox checked={accept} onChange={value => setAccept(value === true)} editMode="direct">接受切换</MpCheckbox>
      <p>当前索引：{current} · 请求索引：{proposal}</p>
      <MpCarousel aria-label="受控切页" value={current} onChange={update} draggable keyboard style={{ height: 180 }}>
        {[1, 2, 3, 4].map(page => (
          <MpCarousel.Item key={page}>
            <div style={{ display: "grid", placeItems: "center", height: "100%", background: "#dbeafe", color: "#1e3a8a" }}>
              第 {page} 页
            </div>
          </MpCarousel.Item>
        ))}
      </MpCarousel>
    </>
  );
}
