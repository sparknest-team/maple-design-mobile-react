import { useState } from "react";

export default function EditableSlides() {
  const [current, setCurrent] = useState(0);
  const [changes, setChanges] = useState(0);

  return (
    <>
      <p>拖动背景切换，输入框保留原生编辑。</p>
      <p role="status">当前索引：{current} · 切换次数：{changes}</p>
      <MpCarousel
        value={current}
        height={180}
        draggable
        touchable
        keyboard
        onChange={next => {
          setCurrent(next);
          setChanges(count => count + 1);
        }}
      >
        {[1, 2, 3].map(page => (
          <MpCarousel.Item key={page}>
            <div style={{ display: "grid", placeItems: "center", height: "100%", background: "#dcfce7", color: "#14532d" }}>
              <label style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
                幻灯片 {page}
                <MpInput aria-label={`幻灯片 ${page}`} placeholder="在此输入" editMode="direct" style={{ maxWidth: 150 }} />
              </label>
            </div>
          </MpCarousel.Item>
        ))}
      </MpCarousel>
    </>
  );
}
